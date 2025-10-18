import { Metadata } from "next";
import { AdminLayout } from "@/components/layouts/AdminLayout";

export const metadata: Metadata = {
  title: "Communication | TaksilaSys",
  description:
    "School communication system for messages, announcements, and notifications",
};

export default function CommunicationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
