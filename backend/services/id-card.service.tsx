import fs from "fs"
import path from "path"
import sharp from "sharp"
import QRCode from "qrcode"
import archiver from "archiver"

type Layout = "horizontal" | "vertical"

export interface SchoolSettings {
  schoolName?: string
  schoolLogoUrl?: string // optional: if provided, will try to embed
  primaryColorHex?: string // optional brand color (fallback used if not provided)
}

export interface IdCardOptions {
  layout?: Layout
  dpi?: number
  includeQR?: boolean
  validUntil?: string // ISO date string
}

function mmToPx(mm: number, dpi = 300) {
  return Math.round((mm / 25.4) * dpi)
}

function getDimensions(layout: Layout, dpi: number) {
  // Standard ID card: 85 x 54 mm (CR80)
  const wmm = layout === "horizontal" ? 85 : 54
  const hmm = layout === "horizontal" ? 54 : 85
  return {
    width: mmToPx(wmm, dpi),
    height: mmToPx(hmm, dpi),
  }
}

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

async function safeFetchBuffer(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const ab = await res.arrayBuffer()
    return Buffer.from(ab)
  } catch {
    return null
  }
}

// Minimal placeholder avatar using SVG initials
function buildInitialsSVG(initials: string, size = 300) {
  const bg = "#e5e7eb"
  const fg = "#111827"
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="100%" height="100%" rx="${size * 0.12}" fill="${bg}" />
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="sans-serif" font-size="${size * 0.45}" fill="${fg}">${initials}</text>
    </svg>`,
  )
}

function buildTextSVG(opts: {
  width: number
  height: number
  layout: Layout
  schoolName: string
  primary: string
  studentName: string
  classLabel: string
  rollNo: string
  id: string
  blood: string
  validUntilLabel: string
}) {
  const { width, height, layout, schoolName, primary, studentName, classLabel, rollNo, id, blood, validUntilLabel } =
    opts

  const padding = Math.round(Math.min(width, height) * 0.06)
  const headerH = Math.round(height * 0.18)
  const contentX = layout === "horizontal" ? Math.round(width * 0.42) : padding
  const contentY =
    layout === "horizontal"
      ? padding + headerH + Math.round(height * 0.02)
      : padding + headerH + Math.round(height * 0.02)
  const labelColor = "#374151"
  const valueColor = "#111827"

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
       Header band 
      <rect x="0" y="0" width="${width}" height="${headerH}" fill="${primary}" />
      <text x="${padding}" y="${Math.round(headerH * 0.65)}" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="${Math.round(headerH * 0.4)}">${schoolName}</text>

       Labels and values 
      <g font-family="sans-serif" font-size="${Math.round(height * 0.06)}">
        <text x="${contentX}" y="${contentY}" fill="${valueColor}" font-weight="700">${studentName}</text>

        <g font-size="${Math.round(height * 0.045)}">
          <text x="${contentX}" y="${contentY + Math.round(height * 0.08)}" fill="${labelColor}" font-weight="600">Class:</text>
          <text x="${contentX + Math.round(width * 0.12)}" y="${contentY + Math.round(height * 0.08)}" fill="${valueColor}">${classLabel}</text>

          <text x="${contentX}" y="${contentY + Math.round(height * 0.14)}" fill="${labelColor}" font-weight="600">Roll No:</text>
          <text x="${contentX + Math.round(width * 0.12)}" y="${contentY + Math.round(height * 0.14)}" fill="${valueColor}">${rollNo}</text>

          <text x="${contentX}" y="${contentY + Math.round(height * 0.2)}" fill="${labelColor}" font-weight="600">ID:</text>
          <text x="${contentX + Math.round(width * 0.12)}" y="${contentY + Math.round(height * 0.2)}" fill="${valueColor}">${id}</text>

          <text x="${contentX}" y="${contentY + Math.round(height * 0.26)}" fill="${labelColor}" font-weight="600">Blood:</text>
          <text x="${contentX + Math.round(width * 0.12)}" y="${contentY + Math.round(height * 0.26)}" fill="${valueColor}">${blood}</text>
        </g>
      </g>

      <g font-family="sans-serif" font-size="${Math.round(height * 0.035)}" fill="#6b7280">
        <text x="${padding}" y="${height - padding / 3}">${validUntilLabel}</text>
      </g>
    </svg>`,
  )
}

export async function generateIdCardImage(student: any, settings: SchoolSettings, options: IdCardOptions) {
  const layout: Layout = options.layout || "horizontal"
  const dpi = options.dpi || 300
  const includeQR = options.includeQR !== false
  const { width, height } = getDimensions(layout, dpi)

  // Prepare directories and filenames
  const outDir = path.resolve(process.cwd(), "backend", "uploads", "idcards")
  ensureDir(outDir)
  const safeStudentId = (student.studentId || String(student._id) || "student").replace(/[^a-zA-Z0-9-_]/g, "_")
  const filename = `idcard_${safeStudentId}_${Date.now()}.png`
  const absPath = path.join(outDir, filename)
  const urlPath = `/uploads/idcards/${filename}`

  // Base canvas
  const bg = await sharp({
    create: {
      width,
      height,
      channels: 3,
      background: "#ffffff",
    },
  })
    .png()
    .toBuffer()

  // School logo (optional)
  let logoBuffer: Buffer | null = null
  if (settings.schoolLogoUrl) {
    logoBuffer = await safeFetchBuffer(settings.schoolLogoUrl)
  }

  // Student photo
  let photoBuffer: Buffer | null = null
  if (student.avatar && /^https?:\/\//i.test(student.avatar)) {
    photoBuffer = await safeFetchBuffer(student.avatar)
  }
  if (!photoBuffer) {
    const initials = `${student.firstName?.[0] || "?"}${student.lastName?.[0] || ""}`.toUpperCase()
    photoBuffer = buildInitialsSVG(initials, 600)
  }

  // Photo target size & position
  const padding = Math.round(Math.min(width, height) * 0.06)
  const headerH = Math.round(height * 0.18)
  const photoW = layout === "horizontal" ? Math.round(width * 0.32) : Math.round(width * 0.6)
  const photoH = layout === "horizontal" ? Math.round(height * 0.72) : Math.round(height * 0.34)
  const photoX = padding
  const photoY = padding + headerH + Math.round(height * 0.02)

  // QR code (optional)
  let qrBuffer: Buffer | null = null
  if (includeQR) {
    qrBuffer = await QRCode.toBuffer(
      `STUDENT:${student.academicInfo?.admissionNumber || student.studentId || student._id}`,
      { width: Math.round(Math.min(width, height) * 0.18) },
    )
  }

  // Build text overlay
  const primary = settings.primaryColorHex || "#1e88e5"
  const studentName = `${student.firstName || ""} ${student.lastName || ""}`.trim() || "Student Name"
  const classLabel = `${student.academicInfo?.grade || ""}${student.academicInfo?.section ? "-" + student.academicInfo.section : ""}`
  const rollNo = `${student.academicInfo?.rollNumber || ""}`
  const id = `${student.academicInfo?.admissionNumber || student.studentId || student._id}`
  const blood = `${student.medicalInfo?.bloodGroup || ""}`
  const validUntil = options.validUntil ? new Date(options.validUntil) : undefined
  const validLabel = `Valid until: ${validUntil ? validUntil.toLocaleDateString() : "—"}`

  const textSVG = buildTextSVG({
    width,
    height,
    layout,
    schoolName: settings.schoolName || "EduManage High School",
    primary,
    studentName,
    classLabel,
    rollNo,
    id,
    blood,
    validUntilLabel: validLabel,
  })

  // Compose layers
  const composites: sharp.OverlayOptions[] = []

  // Header logo if available
  if (logoBuffer) {
    composites.push({
      input: await sharp(logoBuffer)
        .resize(Math.round(headerH * 0.9), Math.round(headerH * 0.9), { fit: "contain" })
        .png()
        .toBuffer(),
      top: Math.round((headerH - Math.round(headerH * 0.9)) / 2),
      left: width - padding - Math.round(headerH * 0.9),
    })
  }

  // Student photo with rounded corners
  const rounded = Buffer.from(
    `<svg><rect x="0" y="0" width="${photoW}" height="${photoH}" rx="${Math.round(photoW * 0.06)}" ry="${Math.round(photoW * 0.06)}"/></svg>`,
  )
  composites.push({
    input: await sharp(photoBuffer!)
      .resize(photoW, photoH, { fit: "cover" })
      .composite([{ input: rounded, blend: "dest-in" }])
      .png()
      .toBuffer(),
    top: photoY,
    left: photoX,
  })

  // QR code bottom-right
  if (qrBuffer) {
    const qrSize = Math.round(Math.min(width, height) * 0.18)
    composites.push({
      input: await sharp(qrBuffer).resize(qrSize, qrSize).png().toBuffer(),
      top: height - qrSize - padding,
      left: width - qrSize - padding,
    })
  }

  // Text overlay
  composites.push({ input: textSVG, top: 0, left: 0 })

  const out = await sharp(bg).composite(composites).png({ quality: 95 }).toBuffer()
  await fs.promises.writeFile(absPath, out)

  return { absolutePath: absPath, urlPath, filename }
}

export async function zipFiles(files: { buffer?: Buffer; path?: string; name: string }[], zipAbsPath: string) {
  await new Promise<void>((resolve, reject) => {
    const output = fs.createWriteStream(zipAbsPath)
    const archive = archiver("zip", { zlib: { level: 9 } })
    output.on("close", () => resolve())
    archive.on("error", (err) => reject(err))
    archive.pipe(output)
    for (const f of files) {
      if (f.buffer) archive.append(f.buffer, { name: f.name })
      else if (f.path) archive.file(f.path, { name: f.name })
    }
    archive.finalize().catch(reject)
  })
}

export async function bulkGenerateIdCardsZip(students: any[], settings: SchoolSettings, options: IdCardOptions) {
  const outDir = path.resolve(process.cwd(), "backend", "uploads", "idcards")
  ensureDir(outDir)
  const zipName = `idcards_${Date.now()}.zip`
  const zipAbsPath = path.join(outDir, zipName)
  const zipUrl = `/uploads/idcards/${zipName}`

  const generated: { abs: string; url: string; name: string; studentId: string }[] = []
  for (const s of students) {
    const { absolutePath, urlPath, filename } = await generateIdCardImage(s, settings, options)
    generated.push({ abs: absolutePath, url: urlPath, name: filename, studentId: s.studentId || String(s._id) })
  }

  await zipFiles(
    generated.map((g) => ({ path: g.abs, name: g.name })),
    zipAbsPath,
  )

  return { zipAbsPath, zipUrl, generated }
}
