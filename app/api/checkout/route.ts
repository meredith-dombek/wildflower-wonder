import { products } from "@/content/products";
import { site } from "@/content/site";
import { canBuy, normalize } from "@/lib/cart";
import { checkoutItems } from "@/lib/orders";
import { stripe } from "@/lib/stripe";

// The cart's "Check out" button posts its lines here; the answer is the address of Stripe's payment page.
// The visitor's cart is only a list of slugs: what is for sale and what it costs is decided here, from content.
export async function POST(req: Request) {
  const forSale = products.filter(canBuy);
  const body: unknown = await req.json().catch(() => null);
  const lines = normalize((body as { lines?: unknown } | null)?.lines, forSale);
  if (lines.length === 0) return Response.json({ error: "Nothing in this cart can be bought." }, { status: 400 });

  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: checkoutItems(lines, forSale),
      metadata: { slugs: lines.map((l) => l.slug).join(",") }, // what the thank-you page and downloads unlock
      success_url: `${site.url}/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site.url}/cart`,
    });
    return Response.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout failed:", e instanceof Error ? e.message : e);
    return Response.json({ error: "Checkout couldn’t open." }, { status: 502 });
  }
}
