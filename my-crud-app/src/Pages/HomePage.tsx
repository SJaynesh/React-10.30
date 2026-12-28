
import { useState } from "react";
import type { productType } from "./AddProductPage";

export default function HomePage() {
    const [allProducts] = useState<productType[]>(
        JSON.parse(localStorage.getItem("allProduct") || "[]")
    );

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12 md:px-12">

            {/* Header */}
            <div className="mx-auto mb-12 max-w-7xl">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-indigo-600">
                    Our Collection
                </p>

                <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                    Discover Our Products
                </h1>

                <p className="mt-3 text-gray-500">
                    Explore our exclusive collection and find something you love.
                </p>
            </div>

            {/* Product Grid */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

                {allProducts.length > 0 ? (
                    allProducts.map((product, index) => (
                        <div
                            key={index}
                            className="cursor-pointer group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Product Image */}
                            <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-100 p-5">
                                <img
                                    src={product.p_image}
                                    alt={product.p_name}
                                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                                />

                                <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                                    Featured
                                </span>
                            </div>

                            {/* Product Details */}
                            <div className="p-5">
                                <h3 className="mb-2 truncate text-xl font-bold text-gray-900">
                                    {product.p_name}
                                </h3>

                                <p className="mb-5 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
                                    {product.p_description}
                                </p>

                                {/* Price & Button */}
                                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Price
                                        </p>
                                        <p className="text-2xl font-bold text-indigo-600">
                                            ${product.p_price}
                                        </p>
                                    </div>

                                    <button
                                        className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-indigo-700 hover:shadow-lg active:scale-95"
                                    >
                                        View More
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full rounded-2xl border-2 border-dashed border-gray-200 bg-white py-20 text-center">
                        <div className="mb-4 text-5xl">🛍️</div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            No Products Found
                        </h2>
                        <p className="mt-2 text-gray-500">
                            Products will appear here once you add them.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}
