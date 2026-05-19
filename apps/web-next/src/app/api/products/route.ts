import { NextResponse } from 'next/server';

export async function GET() {
  const categories = ["Tech", "Home", "Grocery", "Apparel", "Gaming"];
  const brands = ["Samsung", "Sony", "Hisense", "Nike", "Nestlé", "Defy"];
  const stores = ["Takealot", "Checkers Sixty60", "Amazon ZA", "Woolworths", "Makro"];

  const placeholderProducts = Array.from({ length: 100 }, (_, i) => {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const store = stores[Math.floor(Math.random() * stores.length)];
    
    return {
      id: String(i + 1),
      title: `${brand} ${category} Essential ${i + 1}`,
      price: Math.floor(Math.random() * 5000) + 199,
      store: store,
      eta: i % 4 === 0 ? "Same Day" : "2-3 Days",
      stock: "In Stock",
      url: "#"
    };
  });

  return NextResponse.json(placeholderProducts);
}
