"use client";

// Opens the browser's print window; the page's print styles decide what ends up on paper.
export function PrintButton({ label }: { label: string }) {
  return <button type="button" className="tab" onClick={() => window.print()}>{label}</button>;
}
