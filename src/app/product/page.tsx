// src/app/product/page.tsx
import dynamic from "next/dynamic";

const ProductClient = dynamic(() => import("./ProductClient"), { ssr: false });

export default function ProductPage() {
  return <ProductClient />;
}
