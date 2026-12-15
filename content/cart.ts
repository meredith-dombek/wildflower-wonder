// ─────────────────────────────────────────────────────────────
//  THE WORDS FOR YOUR CART
//  The cart, its link in the top menu and the "Add to cart" button
//  only show once something can really be bought (Step 5 connects
//  payment). Until then, the cart page says nothing is for sale yet.
// ─────────────────────────────────────────────────────────────

export const cart = {
  title: "Your cart",
  intro: "Saved on this device, so it’s still here when you come back.",
  menu: "Cart", // the top-menu link, followed by how many things are in it

  add: "Add to cart", // the button on a product's page
  added: "In your cart", // the button once it's added
  see: "See your cart",

  listTitle: "In your cart",
  listArt: "butterfly", // the painting on the cart packet
  remove: "Remove",
  qty: "How many", // for kits in a box; a download is always one
  total: "Total",

  empty: {
    title: "Nothing in your cart",
    soon: "Empty",
    text: "Your cart is empty.",
    nothingForSale: "Nothing can be bought yet. The first pack is still being made.",
    art: "acorn",
  },
  shopLink: "Go to the shop",
};
