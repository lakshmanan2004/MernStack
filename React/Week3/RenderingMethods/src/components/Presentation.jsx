import { useNavigate } from "react-router-dom";

export const Presentation = ({ products }) => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/singleproduct/${id}`);
  };

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div
          key={product.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
        >
          <div className="relative h-48 w-full overflow-hidden bg-slate-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs font-medium ${
                product.inStock
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-rose-100 text-rose-800"
              }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {product.category}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">
                {product.name}
              </h2>
              <p className="mt-1 text-xl font-bold text-indigo-600">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
            </div>

            <button
              onClick={() => handleClick(product.id)}
              className="mt-5 w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
            >
              Select to Preview
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
