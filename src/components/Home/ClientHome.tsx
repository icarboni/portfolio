"use client";

import dynamic from "next/dynamic";

const Home = dynamic(() => import("@/components/Home/Home"), { ssr: false });

export default function ClientHome() {
  return <Home />;
}