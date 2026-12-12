import { useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";

export const SingleProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const findProduct = products.find((product) => product.id === Number(id));

  if (!findProduct) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The product you are looking for does not exist.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate("/")}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-100"
        >
          ← Back to Products
        </button>

        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
          <div className="h-72 bg-slate-100 md:h-auto">
            <img
              src={findProduct.image}
              alt={findProduct.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {findProduct.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    findProduct.inStock
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {findProduct.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold text-slate-900">
                {findProduct.name}
              </h1>

              <p className="mt-3 text-3xl font-bold text-indigo-600">
                ₹{findProduct.price.toLocaleString("en-IN")}
              </p>
            </div>

            <button
              disabled={!findProduct.inStock}
              className={`mt-8 w-full rounded-xl px-5 py-3 text-sm font-semibold transition ${
                findProduct.inStock
                  ? "cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
                  : "cursor-not-allowed bg-slate-200 text-slate-500"
              }`}
            >
              {findProduct.inStock ? "Add to Cart" : "Currently Unavailable"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
