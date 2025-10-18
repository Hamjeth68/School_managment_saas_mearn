import dynamic from "next/dynamic"

const ForgotPasswordForm = dynamic(
  () => import("@/components/auth/forgot-password-form").then((m) => m.ForgotPasswordForm).catch(() => () => null),
  { ssr: false },
)

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      {ForgotPasswordForm ? (
        <ForgotPasswordForm />
      ) : (
        <p className="text-muted-foreground">Forgot password is not available.</p>
      )}
    </main>
  )
}
