"use client";

import { Toaster } from "react-hot-toast";
import { NextAuthProvider } from "@/app/providors";

export default function HostingMaintenanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextAuthProvider>
      {children}
      <Toaster position="bottom-center" />
    </NextAuthProvider>
  );
}
