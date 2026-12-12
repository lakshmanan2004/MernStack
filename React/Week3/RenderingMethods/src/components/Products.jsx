import { Presentation } from "./Presentation";
import { products } from "../data/products";

export const Products = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Featured Products
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Select a product to preview its details.
          </p>
        </header>
        <Presentation products={products} />
      </div>
    </div>
  );
};
