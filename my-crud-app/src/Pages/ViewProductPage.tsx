import { useState } from "react";
import type { productType } from "./AddProductPage";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export default function ViewProductPage() {

    const [allProducts, setAllProduct] = useState<productType[]>(JSON.parse(localStorage.getItem("allProduct") || "[]"));

    const navigate = useNavigate();

    const deleteProduct = (id: number) => {

        const updatedProducts = allProducts.filter((product) => product.id !== id);

        // 49517 !== 95274 
        // updatedProducts = [{iphone} , {tomato}, {pencil}]

        setAllProduct(updatedProducts);

        localStorage.setItem("allProduct", JSON.stringify(updatedProducts));

        toast.success(`Product deleted successfully..`);
    }

    return (
        <div className="mx-auto max-w-7xl">
            {/* Page Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        View Products
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Browse and manage all products in your catalog.
                    </p>
                </div>

                <button
                    type="button"
                    className="inline-flex w-fit items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Product
                </button>
            </div>

            {/* Table Card — no overflow-x-auto, no min-width */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full table-fixed border-collapse text-left text-xs">
                    {/* Proportional column widths */}
                    <colgroup>
                        <col className="w-[4%]" />
                        <col className="w-[7%]" />
                        <col className="w-[14%]" />
                        <col className="w-[10%]" />
                        <col className="w-[8%]" />
                        <col className="w-[9%]" />
                        <col className="w-[10%]" />
                        <col className="w-[8%]" />
                        <col className="w-[20%]" />
                        <col className="w-[10%]" />
                    </colgroup>

                    <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            <th className="px-3 py-3">No</th>
                            <th className="px-3 py-3">ID</th>
                            <th className="px-3 py-3">Name</th>
                            <th className="px-3 py-3">Category</th>
                            <th className="px-3 py-3">Price</th>
                            <th className="px-3 py-3">Stock</th>
                            <th className="px-3 py-3">Tags</th>
                            <th className="px-3 py-3">Image</th>
                            <th className="px-3 py-3">Description</th>
                            <th className="px-3 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {
                            allProducts.map((product, index) => {
                                return <tr key={index} className="transition hover:bg-slate-50">
                                    <td className="px-3 py-3 font-medium text-slate-500">{index + 1}</td>

                                    <td className="px-3 py-3">
                                        <span className="inline-flex rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                                            {product.id}
                                        </span>
                                    </td>

                                    <td className="px-3 py-3 font-semibold text-slate-900">
                                        <span className="block truncate">{product.p_name}</span>
                                    </td>

                                    <td className="px-3 py-3">
                                        <span className="inline-flex max-w-full truncate rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                                            {product.p_category}
                                        </span>
                                    </td>

                                    <td className="px-3 py-3 font-semibold text-slate-900">
                                        ${product.p_price}
                                    </td>

                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                            {product.p_stock}
                                        </span>
                                    </td>

                                    <td className="px-3 py-3">
                                        {product.p_tags.map((tag, i) => {
                                            return <span key={i} className="inline-flex max-w-full truncate rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                                                {tag}
                                            </span>
                                        })}
                                    </td>

                                    <td className="px-3 py-3">
                                        <img
                                            src={product.p_image}
                                            alt="iPhone 18"
                                            className="h-10 w-10 rounded-md border border-slate-200 bg-slate-50 object-contain p-0.5"
                                        />
                                    </td>

                                    <td className="px-3 py-3">
                                        <p className="line-clamp-2 text-[11px] leading-snug text-slate-600">
                                            {product.p_description}
                                        </p>
                                    </td>

                                    <td className="px-3 py-3">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <button
                                                type="button"
                                                title="Edit"
                                                onClick={() => {
                                                    navigate(`/edit-product/${product.id}`);
                                                }}
                                                aria-label="Edit"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            >
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => deleteProduct(product.id)}
                                                title="Delete"
                                                aria-label="Delete"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-red-200 bg-white text-red-600 shadow-sm transition hover:border-red-300 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                            >
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-3 py-2.5 text-[11px] text-slate-500">
                    <span>Showing 1 of 1 product</span>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                            disabled
                        >
                            Previous
                        </button>
                        <button
                            type="button"
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                            disabled
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}