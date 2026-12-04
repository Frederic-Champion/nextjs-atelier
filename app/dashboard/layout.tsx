'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import clsx from "clsx";

export default function Dashboard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div>
      <header>
        <nav className="border border-blue-400 flex gap-4">
          <Link className={clsx("hover:text-blue-300", {"text-red-500" : pathname === "/dashboard"})} href="/dashboard" >Accueil</Link>
          <Link className={clsx("hover:text-blue-300", {"text-red-500" : pathname === "/dashboard/montures"})} href="/dashboard/montures" >Montures</Link>
          <Link className={clsx("hover:text-blue-300", {"text-red-500" : pathname === "/dashboard/clients"})} href="/dashboard/clients" >Clients</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
