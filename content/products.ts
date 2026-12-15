// ─────────────────────────────────────────────────────────────
//  YOUR PRODUCTS AND SHOP SHELVES
//  To add a product: copy everything from one { to its matching },
//  paste it below the last one, and change the words.
// ─────────────────────────────────────────────────────────────

export type Product = {
  slug: string; // the product's web address: lowercase words with dashes
  name: string;
  kind: "digital" | "physical";
  category: CategoryId;
  price: number; // in dollars
  ages: string;
  status: "coming-soon" | "available";
  summary: string;
  format: string;
  cover: string; // a picture inside the "public" folder
  coverAlt: string; // describe the picture for people who can't see it
  // Each page of a printable, or each thing in a kit's box. "about" (optional) says what a child does with it.
  // A preview picture is optional: src is a picture inside the "public" folder, alt describes it for people who can't see it.
  inside: { name: string; about?: string; preview?: { src: string; alt: string } }[];
};

export const products: Product[] = [
  {
    slug: "my-little-nature-explorer-pack",
    name: "My Little Nature Explorer Pack",
    kind: "digital",
    category: "digital-downloads",
    price: 6.99,
    ages: "3–6",
    status: "coming-soon",
    summary:
      "Nine pages to print, tuck under your arm and take outside. Your child hunts, matches, counts, colors and glues, and comes home a certified Little Explorer.",
    format: "Nine-page printable PDF",
    cover: "/products/my-little-nature-explorer-pack/cover.webp",
    coverAlt:
      "Pack cover in cut paper: a rabbit on a green hill among tall flowers, with a bee and a butterfly above.",
    inside: [
      {
        name: "Nature scavenger hunt",
        about: "Take this page outside. Each time you find one, color in its circle.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-1-scavenger-hunt.webp",
          alt: "Page 1 mockup, Nature Scavenger Hunt: a bee, leaf, rabbit, flower, rock, butterfly, mushroom, bird and acorn to find outside, each with a circle to color in.",
        },
      },
      {
        name: "Leaf identification activity",
        about: "Find a leaf outside and hold it next to these. Which shape is most like yours?",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-2-leaf-identification.webp",
          alt: "Page 2 mockup, Which Leaf Is It?: oak, aspen, willow and fern leaves, each with a hint about its shape, and a box for a leaf rubbing.",
        },
      },
      {
        name: "Flower coloring page",
        about: "What colors are the flowers near you? Use those, or make up your own.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-3-flower-coloring.webp",
          alt: "Page 3 mockup, Color the Meadow: tall flowers, a bee, a butterfly and a ladybug under a sun and a cloud, drawn in outline to color.",
        },
      },
      {
        name: "Bug discovery worksheet",
        about: "Look under leaves, on flowers and along the path. Color a circle for each one you see.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-4-bug-discovery.webp",
          alt: "Page 4 mockup, Bug Discovery: a ladybug, bee, butterfly and ant, each with five circles to color, and a box to draw a bug you found.",
        },
      },
      {
        name: "Nature matching game",
        about: "Draw a line from each one to its shadow.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-5-nature-matching.webp",
          alt: "Page 5 mockup, Match the Shadows: five pictures on the left to join with a line to their shadows on the right.",
        },
      },
      {
        name: "Outdoor observation sheet",
        about: "Circle what you noticed. Then draw one thing you saw.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-6-outdoor-observation.webp",
          alt: "Page 6 mockup, What I Noticed Outside: lines for the date and place, the weather and sounds to circle, and a box to draw something you saw.",
        },
      },
      {
        name: "Nature counting activity",
        about: "Color each one as you count it. Then circle the number.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-7-nature-counting.webp",
          alt: "Page 7 mockup, Count with Me: rows of acorns, a snail, ladybugs, mushrooms and leaves to count, with the numbers 1 to 5 to circle.",
        },
      },
      {
        name: "Create-your-own nature collage",
        about: "Collect leaves, petals, seeds and grass. Glue them onto the tree, or make something all your own.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-8-nature-collage.webp",
          alt: "Page 8 mockup, Make a Nature Collage: the outline of a bare tree to glue leaves, petals, seeds and grass onto.",
        },
      },
      {
        name: "Little Explorer certificate",
        about: "For the end of the adventure: your child’s name, the date, and a grown-up’s signature.",
        preview: {
          src: "/products/my-little-nature-explorer-pack/page-9-explorer-certificate.webp",
          alt: "Page 9 mockup, Little Explorer certificate: a rosette with a butterfly, a line for the child's name, and lines for the date and a grown-up's signature, above a flowery meadow.",
        },
      },
    ],
  },
];

export type CategoryId = "digital-downloads" | "nature-crafts" | "seasonal-activities" | "activity-bundles" | "craft-kits";

// A shelf is drawn in pencil until a product above is in it; then it is painted.
export const categories: { id: CategoryId; name: string; plan: string; plant: string }[] = [
  { id: "digital-downloads", name: "Digital Downloads", plan: "Scavenger hunts, coloring pages, nature journals and worksheets to print.", plant: "plant-poppy" },
  { id: "nature-crafts", name: "Nature Crafts", plan: "Things to make from what you find on a walk.", plant: "plant-daisy" },
  { id: "seasonal-activities", name: "Seasonal Activities", plan: "Activity packs to match what’s happening outside.", plant: "plant-balsam" },
  { id: "activity-bundles", name: "Activity Bundles", plan: "Several activities gathered together.", plant: "plant-lupine" },
  { id: "craft-kits", name: "Physical Craft Kits", plan: "Hands-on kits and boxes that arrive by mail.", plant: "plant-cone" },
];
