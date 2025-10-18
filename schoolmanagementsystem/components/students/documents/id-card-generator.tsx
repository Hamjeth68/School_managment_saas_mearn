"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Download, Printer, QrCode, Image as ImageIcon } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { QRCodeSVG } from "qrcode.react";

type IDCardLayout = "vertical" | "horizontal";

interface IDCardData {
  studentName: string;
  admissionNumber: string;
  class: string;
  section: string;
  rollNumber: string;
  bloodGroup: string;
  address: string;
  validUntil: string;
  photo: string;
  includeQR: boolean;
  includeBarcode: boolean;
  layout: IDCardLayout;
  showSchoolLogo: boolean;
  showPrincipalSign: boolean;
}

export function IDCardGenerator() {
  const idCardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<IDCardData>({
    studentName: "John Doe",
    admissionNumber: "ADM-2023-001",
    class: "10th Grade",
    section: "A",
    rollNumber: "23",
    bloodGroup: "O+",
    address: "123 School Street, City",
    validUntil: "2024-12-31",
    photo: "/avatars/01.png",
    includeQR: true,
    includeBarcode: true,
    layout: "horizontal",
    showSchoolLogo: true,
    showPrincipalSign: true,
  });

  const handlePrint = useReactToPrint({
    content: () => idCardRef.current,
    pageStyle: `
      @page { size: auto; margin: 0; }
      @media print { 
        body { -webkit-print-color-adjust: exact; }
      }
    `,
  });

  const handleDownload = () => {
    // In a real app, this would generate and download the ID card as an image
    alert("Downloading ID Card...");
  };

  const generateBarcode = (text: string) => {
    // In a real app, this would generate a barcode
    return `BAR-${text}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Preview Section */}
        <div className="flex-1">
          <Card>
            <CardHeader>
              <CardTitle>ID Card Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                ref={idCardRef}
                className={`
                  bg-white border rounded-lg overflow-hidden shadow-lg
                  ${
                    formData.layout === "horizontal"
                      ? "w-[85mm] h-[54mm]"
                      : "w-[54mm] h-[85mm]"
                  }
                  mx-auto p-4 relative
                `}
                style={{
                  background:
                    "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              >
                {formData.showSchoolLogo && (
                  <div className="absolute top-2 right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <div className="text-xs font-bold text-center">
                      SCHOOL
                      <br />
                      LOGO
                    </div>
                  </div>
                )}

                <div
                  className={`flex ${
                    formData.layout === "horizontal" ? "flex-row" : "flex-col"
                  } gap-4 h-full`}
                >
                  <div
                    className={`flex ${
                      formData.layout === "horizontal" ? "flex-col" : "flex-row"
                    } items-center gap-3`}
                  >
                    <div className="relative">
                      <Avatar className="h-24 w-20 border-2 border-white shadow-md">
                        <AvatarImage src={formData.photo} />
                        <AvatarFallback>
                          {formData.studentName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      {formData.includeQR && (
                        <div className="absolute -bottom-2 -right-2 bg-white p-0.5 rounded">
                          <QRCodeSVG
                            value={`STUDENT:${formData.admissionNumber}`}
                            size={40}
                            level="L"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg">
                        {formData.studentName}
                      </h3>
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                        <div className="font-medium">Class:</div>
                        <div>
                          {formData.class} - {formData.section}
                        </div>

                        <div className="font-medium">Roll No:</div>
                        <div>{formData.rollNumber}</div>

                        <div className="font-medium">ID:</div>
                        <div>{formData.admissionNumber}</div>

                        <div className="font-medium">Blood Group:</div>
                        <div>{formData.bloodGroup}</div>
                      </div>
                    </div>

                    {formData.includeBarcode && (
                      <div className="mt-2 pt-1 border-t border-dashed border-gray-300 text-center">
                        <div className="text-[8px] font-mono tracking-widest">
                          {generateBarcode(formData.admissionNumber)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {formData.showPrincipalSign && (
                  <div className="absolute bottom-2 right-2 text-[8px] text-right">
                    <div className="border-t border-gray-400 w-16 mt-1"></div>
                    <div>Principal's Signature</div>
                  </div>
                )}

                <div className="absolute bottom-1 left-2 text-[6px] text-gray-500">
                  Valid until:{" "}
                  {new Date(formData.validUntil).toLocaleDateString()}
                </div>
              </div>

              <div className="mt-4 flex gap-2 justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrint}
                  className="gap-1"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="gap-1"
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Settings Section */}
        <div className="w-full md:w-80 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>ID Card Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Layout</Label>
                <Select
                  value={formData.layout}
                  onValueChange={(value: IDCardLayout) =>
                    setFormData((prev) => ({ ...prev, layout: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select layout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="horizontal">Horizontal</SelectItem>
                    <SelectItem value="vertical">Vertical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Student Photo</Label>
                <div className="flex items-center gap-2">
                  <Avatar>
                    <AvatarImage src={formData.photo} />
                    <AvatarFallback>Photo</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm" className="gap-1">
                    <ImageIcon className="h-4 w-4" />
                    Upload
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Include QR Code</Label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeQR"
                      checked={formData.includeQR}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                          ...prev,
                          includeQR: Boolean(checked),
                        }))
                      }
                    />
                    <label
                      htmlFor="includeQR"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Enable QR
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Include Barcode</Label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeBarcode"
                      checked={formData.includeBarcode}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                          ...prev,
                          includeBarcode: Boolean(checked),
                        }))
                      }
                    />
                    <label
                      htmlFor="includeBarcode"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Enable Barcode
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Valid Until</Label>
                <Input
                  type="date"
                  value={formData.validUntil}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      validUntil: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="pt-2">
                <Button className="w-full" onClick={handlePrint}>
                  Generate & Print ID Card
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
