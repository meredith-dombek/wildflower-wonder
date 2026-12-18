import "server-only";
import Stripe from "stripe";

// The Stripe connection, server-side only. The secret key lives in .env.local (and the host's settings), never in git.
export const stripe = () => new Stripe(process.env.STRIPE_SECRET_KEY!);

// A Checkout Session by its id, or null when the id is malformed, unknown, or Stripe can't be reached (or has no key).
export async function findOrder(id: string) {
  if (!id.startsWith("cs_")) return null;
  try {
    return await stripe().checkout.sessions.retrieve(id);
  } catch {
    return null;
  }
}
