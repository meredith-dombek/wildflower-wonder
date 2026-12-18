// ─────────────────────────────────────────────────────────────
//  THE WORDS FOR PAYING AND DOWNLOADING
//  The "Check out" button on the cart, and the thank-you page
//  buyers land on after paying, where they download their PDFs.
// ─────────────────────────────────────────────────────────────

export const checkout = {
  button: "Check out",
  going: "Opening secure checkout…", // shown while the button waits for Stripe
  note: "You’ll pay on Stripe’s secure page, then come straight back here to download.",
  failed: "Checkout couldn’t open just now. Please try again in a minute.",
  pageTitle: "Your order", // the browser tab on the thank-you page, whatever the order's state

  thanks: {
    title: "Thank you!",
    intro: "Your order is paid. Your downloads are ready below.",
    downloadsTitle: "Your downloads",
    download: "Download", // followed by the product's name
    keep: "Bookmark this page: your download links work for 30 days.",
    art: "daisy",
  },
  waiting: {
    title: "Almost there",
    intro: "Your payment is still going through.",
    text: "Refresh this page in a minute or two. Your downloads appear here as soon as the payment is complete.",
    soon: "Processing",
    art: "snail",
  },
  missing: {
    title: "We couldn’t find this order",
    intro: "The link may be incomplete, or its downloads may have expired.",
    text: "If you paid and can’t download your pack, write to us and we’ll sort it out:",
    soon: "Not found",
    art: "acorn",
  },
};
