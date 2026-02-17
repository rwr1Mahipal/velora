export const products = [
  {
    slug: "shadow-drip",
    name: "Shadow Drip",
    badge: "SALE",
    section: "newDrops",
    description:
      "A sleek, minimalist hoodie with dark tones and subtle reflective accents for an effortless street vibe.",
    price: 79,
    oldPrice: 99,
    image:
      "https://cdn.prod.website-files.com/68d5557e8cbe8b50de16449b/68d816cb57575926666bc94f_1.jpeg",
  },
  {
    slug: "urban-phantom",
    name: "Urban Phantom",
    badge: "DROP",
    section: "newDrops",
    description:
      "An oversized hoodie with graphics and a stealthy aesthetic inspired by city nights.",
    price: 99,
    oldPrice: 129,
    image:
      "https://cdn.prod.website-files.com/68d5557e8cbe8b50de16449b/68d7ee3c7ca91f74c1e24b2c_2.jpeg",
  },
  {
    slug: "neon-rebellion",
    name: "Neon Rebellion",
    badge: "NEW",
    section: "newDrops",
    description:
      "A statement piece with vibrant neon details and rebellious street art influences for a standout look.",
    price: 89,
    oldPrice: 119,
    image:
      "https://cdn.prod.website-files.com/68d5557e8cbe8b50de16449b/68d55e0e87d41cc4270481e1_3.jpeg",
  },
  {
    slug: "crop-top",
    name: "Crop Top",
    badge: "SALE",
    section: "featuredDrops",
    description:
      "A sleek modern crop top designed for effortless layering and everyday style, keeping your look fresh and confident.",
    price: 79,
    oldPrice: 99,
    image:
      "https://cdn.prod.website-files.com/68d40147877fa1b7a07fd6b5/68d93c13ea9e4ce588c84db5_1.avif",
  },
  {
    slug: "spring-jacket",
    name: "Spring Jacket",
    badge: "DROP",
    section: "featuredDrops",
    description:
      "Lightweight and versatile, the BreezeLite Spring Jacket combines comfort and style to keep you cozy on breezy days.",
    price: 99,
    oldPrice: 129,
    image:
      "https://cdn.prod.website-files.com/68d40147877fa1b7a07fd6b5/68d947f31ada6ea065d023c3_2.avif",
  },
  {
    slug: "summer-cap",
    name: "Summer Cap",
    badge: "NEW",
    section: "featuredDrops",
    description:
      "Stay cool and protected with the SunShade Summer Cap, featuring breathable fabric and UV protection for sunny days.",
    price: 89,
    oldPrice: 119,
    image:
      "https://cdn.prod.website-files.com/68d40147877fa1b7a07fd6b5/68d947f32051cb9faf3182b1_3.avif",
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

