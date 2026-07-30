import React from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen flex flex-col justify-between"
      style={{
        backgroundColor: "var(--ip-background)",
        color: "var(--ip-foreground)",
      }}
    >
      {/* Header / Brand */}
      <header className="px-6 py-5 max-w-6xl mx-auto w-full flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            i
          </span>
          <span style={{ color: "var(--ip-primary)" }}>instan</span>
          <span style={{ color: "var(--ip-secondary)" }}>.page</span>
        </Link>
      </header>

      {/* Main Form Container */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div
          className="w-full max-w-md p-8 rounded-2xl shadow-xl border transition-all"
          style={{
            backgroundColor: "var(--ip-surface)",
            borderColor: "var(--ip-border)",
          }}
        >
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm" style={{ color: "var(--ip-muted)" }}>
        &copy; {new Date().getFullYear()} InstanPage. Hak Cipta Dilindungi.
      </footer>
    </div>
  );
}
