"use client";

// Import Sidebar
import Sidebar from "./sidebar";

export default function MainTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <Sidebar />

      {/* AREA KONTEN */}
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}
