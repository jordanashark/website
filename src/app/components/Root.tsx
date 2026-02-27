import { Outlet } from "react-router";
import { Header } from "./Header";
import React from "react";

export function Root() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
