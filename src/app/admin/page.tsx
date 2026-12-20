import type { Metadata } from "next";
import { AdminDashboard } from "@/features/admin";

export const metadata: Metadata = {
  title: "Admin Panel - Manage Comments",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
