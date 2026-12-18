import { readFile } from "node:fs/promises";
import path from "node:path";
import { products } from "@/content/products";
import { downloadable } from "@/lib/orders";
import { findOrder } from "@/lib/stripe";

// Hands out a paid PDF from private/downloads, only after Stripe confirms this order paid for it, within the download window.
// Any failure goes back to the thank-you page, which explains what's wrong in plain words.
export async function GET(req: Request, ctx: RouteContext<"/api/download/[slug]">) {
  const { slug } = await ctx.params;
  const id = new URL(req.url).searchParams.get("session") ?? "";
  const back = Response.redirect(new URL(`/thanks?session_id=${encodeURIComponent(id)}`, req.url), 303);

  // The slug must name a real download: it picks the file, so nothing typed in the address reaches the file path.
  const product = products.find((p) => p.slug === slug && p.kind === "digital");
  const order = product && (await findOrder(id));
  if (!product || !order || !downloadable(order).includes(product.slug)) return back;

  const file = await readFile(path.join(process.cwd(), "private", "downloads", `${product.slug}.pdf`)).catch(() => null);
  if (!file) {
    console.error(`Paid download missing: private/downloads/${product.slug}.pdf`);
    return back;
  }
  return new Response(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${product.slug}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
