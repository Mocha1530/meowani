import { notFound } from "next/navigation";
import { Suspense } from "react";

/** Scratch pages for development; they 404 in production. */
export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  return <Suspense>{children}</Suspense>;
}
