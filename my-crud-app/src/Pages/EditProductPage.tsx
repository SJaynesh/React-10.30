import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { productType } from "./AddProductPage";
import { useNavigate, useParams } from "react-router";



export default function EditProductPage() {

    const { productId } = useParams();
    const navigate = useNavigate();


    useEffect(() => {

        let allProducts: productType[] = JSON.parse(localStorage.getItem('allProduct') || "[]");

        if (allProducts.length === 0) {
            navigate(-1);
        }

        let findProduct: any = allProducts.find((product) => product.id === Number(productId));

        setProduct(findProduct);

    }, []);


    const [product, setProduct] = useState<productType>({
        id: Math.floor(10000 + Math.random() * 99999),
        p_name: "",
        p_category: "",
        p_price: "",
        p_stock: 0,
        p_tags: [],
        p_image: "",
        p_description: "",
    });

    const [errorMsg, setErrorMsg] = useState<any>({});


    const validation = () => {
        let error: any = {};

        if (!product.p_name) {
            error.p_name = "product name is required"
        }

        if (!product.p_category) {
            error.p_category = "product category is required"
        }

        if (!product.p_price) {
            error.p_price = "product price is required"
        }

        if (product.p_stock === 0) {
            error.p_stock = "product stock is required"
        }

        if (product.p_tags.length === 0) {
            error.p_tags = "product tags is required"
        }

        if (!product.p_image) {
            error.p_image = "product image is required"
        }

        if (!product.p_description) {
            error.p_description = "product description is required"
        }

        setErrorMsg(error);

        return Object.keys(error).length;
        // ["p_name", "p_category"] 7
    }

    function updateProduct(event: any) {
        event.preventDefault();

        if (validation() !== 0) {
            return;
        }

        // update logic

        let allProduct: productType[] = JSON.parse(localStorage.getItem("allProduct") || "[]");

        allProduct = allProduct.map((p) => {
            if (p.id === Number(productId)) {
                return product;
            }

            return p;
        });

        localStorage.setItem("allProduct", JSON.stringify(allProduct)); // "[{iphone 18}]"

        toast.success(`${product.p_name} updated successfully`);

        navigate('/view-product')

    }

    const setOnChange = (event: any) => {

        const name = event.target.name; // p_stock
        let value = event.target.value; // "beds"

        if (name === "p_stock") {
            value = Number(value);
        }

        if (name !== "p_tags") {
            setProduct(state => ({ ...state, [name]: value }));
        } else {
            const checked = event.target.checked
            setProduct(state => ({
                ...state,
                [name]: checked
                    ? [...state.p_tags, value]
                    : state.p_tags.filter(tag => tag !== value)
            }));
        }
    }



    return (
        <div className="mx-auto max-w-3xl">
            {/* Page Header */}
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Update Product
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    Fill in the details below to update product to your catalog.
                </p>
            </div>


            {/* Form Card */}
            <form
                onSubmit={updateProduct}
                className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
                {/* Product Name */}
                <div>
                    <label
                        htmlFor="p_name"
                        className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                        Product Name
                    </label>
                    <input
                        id="p_name"
                        type="text"
                        name="p_name"
                        value={product.p_name}
                        onChange={setOnChange}
                        placeholder="Enter product name"
                        className={`w-full rounded-lg border ${errorMsg.p_name ? "border-red-500 focus:border-red-500" : "border-slate-300 focus:border-blue-500"} bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition  focus:outline-none `}
                    />
                    <span className="text-red-500">{errorMsg.p_name}</span>
                </div>

                {/* Category + Price (2-col on sm+) */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {/* Product Category */}
                    <div>
                        <label
                            htmlFor="p_category"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Product Category
                        </label>
                        <select
                            name="p_category"
                            onChange={setOnChange}
                            value={product.p_category}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        >
                            <option value="">Select</option>
                            <option>Beauty</option>
                            <option>Sports</option>
                            <option>Fashion</option>
                            <option>Electronic</option>
                            <option>Fragrances</option>
                            <option>Furniture</option>
                            <option>Groceries</option>
                        </select>
                        <span className="text-red-500">{errorMsg.p_category}</span>
                    </div>

                    {/* Product Price */}
                    <div>
                        <label
                            htmlFor="p_price"
                            className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                            Product Price
                        </label>
                        <div className="relative">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                                $
                            </span>
                            <input
                                id="p_price"
                                type="number"
                                name="p_price"
                                value={product.p_price}
                                onChange={setOnChange}
                                placeholder="0.00"
                                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-7 pr-3.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            />
                            <span className="text-red-500">{errorMsg.p_price}</span>
                        </div>
                    </div>
                </div>

                {/* Product Stock */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Product Stock
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {[5, 10, 15, 20, 25].map((n) => (
                            <label
                                key={n}
                                className="group flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 has-checked:border-blue-500 has-checked:bg-blue-50 has-checked:text-blue-700"
                            >
                                <input
                                    type="radio"
                                    name="p_stock"
                                    value={n}
                                    checked={product.p_stock === n}
                                    onChange={setOnChange}
                                    className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/20"
                                />
                                {n}
                            </label>
                        ))}


                    </div>
                    <span className="text-red-500">{errorMsg.p_stock}</span>
                </div>

                {/* Product Tags */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Product Tags
                    </label>
                    <div className="flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
                        {[
                            "beauty",
                            "mascara",
                            "eyeshadow",
                            "face powder",
                            "lipstick",
                            "perfumes",
                            "fragrances",
                            "furniture",
                            "beds",
                            "sofa",
                            "Phone",
                            "TV",
                            "clothes",
                            "fruits",
                            "vegetables",
                            "cat food",
                            "pet supplies",
                        ].map((tag) => (
                            <label
                                key={tag}
                                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 has-checked:border-blue-500 has-checked:bg-blue-50 has-checked:text-blue-700"
                            >
                                <input
                                    type="checkbox"
                                    name="p_tags"
                                    value={tag}
                                    checked={product.p_tags.includes(tag)}
                                    onChange={setOnChange}
                                    className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500/20"
                                />
                                {tag}
                            </label>
                        ))}
                    </div>
                    <span className="text-red-500">{errorMsg.p_tags}</span>
                </div>

                {/* Product Image */}
                <div>
                    <label
                        htmlFor="p_image"
                        className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                        Product Image
                    </label>
                    <input
                        id="p_image"
                        type="text"
                        name="p_image"
                        onChange={setOnChange}
                        value={product.p_image}
                        placeholder="Enter product image URL"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <span className="text-red-500">{errorMsg.p_image}</span>
                </div>

                {/* Product Description */}
                <div>
                    <label
                        htmlFor="p_description"
                        className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                        Product Description
                    </label>
                    <textarea
                        id="p_description"
                        name="p_description"
                        rows={4}
                        onChange={setOnChange}
                        value={product.p_description}
                        placeholder="Describe your product..."
                        className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <span className="text-red-500">{errorMsg.p_description}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-6">
                    <button
                        type="reset"
                        className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                        Reset
                    </button>
                    <button
                        type="submit"
                        className="rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition hover:from-amber-600 hover:to-yellow-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
    );
}