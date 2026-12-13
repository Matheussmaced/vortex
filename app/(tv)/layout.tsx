import { Suspense } from "react";
import { Header } from "@/components/header";

export default function TvLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>
      <main className="fade-in pb-10">{children}</main>
    </>
  );
}
