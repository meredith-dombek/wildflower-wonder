import type { CategoryId, Product } from "@/content/products";

type Shelf = { id: CategoryId; name: string; plan: string };

const words = (text: string) => text.toLowerCase().replace(/’/g, "'");

// Every word typed has to appear somewhere in the text, in any order.
const matches = (text: string, query: string[]) => query.every((w) => words(text).includes(w));

// One row per shelf, in shelf order. A shelf is empty when no product is in it.
// A search word found in the shelf's name or plan shows the whole shelf, even an empty one.
export function searchShop<S extends Shelf>(query: string, shelves: S[], products: Product[]) {
  const q = words(query).split(/\s+/).filter(Boolean);
  return shelves.map((shelf) => {
    const all = products.filter((p) => p.category === shelf.id);
    const shelfHit = matches(`${shelf.name} ${shelf.plan}`, q);
    const items = shelfHit ? all : all.filter((p) => matches([shelf.name, p.name, p.summary, p.format, ...p.inside.map((i) => i.name)].join(" "), q));
    return { shelf, items, empty: all.length === 0, shown: shelfHit || items.length > 0 };
  });
}
