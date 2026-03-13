import { error } from "@sveltejs/kit";

const products = [
  {
    id: 1,
    slug: "hydrating-shampoo",
    name: "Hydrating Shampoo",
    category: "Shampoo",
    price: 24,
    image: "/images/products/shampoo-1.jpg",
    description: "Professional shampoo for daily hair care.",
    details:
      "A gentle hydrating shampoo designed to cleanse the hair without stripping natural moisture. Ideal for regular use and dry hair types."
  },
  {
    id: 2,
    slug: "repair-conditioner",
    name: "Repair Conditioner",
    category: "Conditioner",
    price: 26,
    image: "/images/products/conditioner-1.jpg",
    description: "Nourishing conditioner for soft and shiny hair.",
    details:
      "A rich conditioner that helps smooth the hair, reduce dryness and improve shine. Perfect for damaged and colored hair."
  },
  {
    id: 3,
    slug: "hair-repair-mask",
    name: "Hair Repair Mask",
    category: "Hair Masks",
    price: 32,
    image: "/images/products/mask-1.jpg",
    description: "Intensive repair treatment for weak hair.",
    details:
      "A deep treatment mask formulated to restore softness, strengthen weak strands and improve overall hair texture."
  },
  {
    id: 4,
    slug: "argan-hair-oil",
    name: "Argan Hair Oil",
    category: "Hair Oils",
    price: 29,
    image: "/images/products/oil-1.jpg",
    description: "Lightweight nourishing oil for hydration and shine.",
    details:
      "A lightweight finishing oil that adds shine, helps reduce frizz and leaves the hair soft without feeling heavy."
  },
  {
    id: 5,
    slug: "texture-spray",
    name: "Texture Spray",
    category: "Styling Products",
    price: 22,
    image: "/images/products/heat-1.jpg",
    description: "Adds volume and texture for styling.",
    details:
      "A styling spray that creates volume, texture and natural movement while maintaining a soft finish."
  },
  {
    id: 6,
    slug: "nail-care-serum",
    name: "Nail Care Serum",
    category: "Treatments",
    price: 18,
    image: "/images/products/styling-1.jpg",
    description: "Professional serum for nail and cuticle care.",
    details:
      "A nourishing treatment serum that helps improve nail and cuticle condition with regular use."
  }
];

export async function load({ params }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    throw error(404, "Product not found");
  }

  return { product };
}
