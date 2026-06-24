// src/app/(protected)/layout.tsx
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-100 bg-white py-4 px-6 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} NextStack. All rights reserved.
      </footer>
    </div>
  );
}
