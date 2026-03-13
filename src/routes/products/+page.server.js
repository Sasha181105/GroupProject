export async function load() {
  const products = [
    {
      id: 1,
      name: "Hydrating Shampoo",
      category: "Shampoo",
      price: 24,
      image: "/images/products/shampoo-1.jpg",
      description: "Professional shampoo for daily hair care."
    },
    {
      id: 2,
      name: "Repair Conditioner",
      category: "Conditioner",
      price: 26,
      image: "/images/products/conditioner-1.jpg",
      description: "Nourishing conditioner for soft and shiny hair."
    },
    {
      id: 3,
      name: "Hair Repair Mask",
      category: "Hair Masks",
      price: 32,
      image: "/images/products/mask-1.jpg",
      description: "Intensive repair treatment for weak hair."
    },
    {
      id: 4,
      name: "Argan Hair Oil",
      category: "Hair Oils",
      price: 29,
      image: "/images/products/oil-1.jpg",
      description: "Lightweight nourishing oil for hydration and shine."
    },
    {
      id: 5,
      name: "Texture Spray",
      category: "Styling Products",
      price: 22,
      image: "/images/products/heat-1.jpg",
      description: "Adds volume and texture for styling."
    },
    {
      id: 6,
      name: "Hair Care Serum",
      category: "Treatments",
      price: 18,
      image: "/images/products/styling-1.jpg",
      description: "Professional serum for hair care."
    }
  ];

  const categories = [
    "All",
    "Shampoo",
    "Conditioner",
    "Hair Masks",
    "Hair Oils",
    "Styling Products",
    "Treatments"
  ];

  return {
    products,
    categories
  };
}