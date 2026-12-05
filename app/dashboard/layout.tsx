import React from "react";
import { NavDashboard } from "@/app/ui/NavDashboard";

export default function Dashboard({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>
        <NavDashboard />
      </header>
      <main>{children}</main>
    </div>
  );
}
