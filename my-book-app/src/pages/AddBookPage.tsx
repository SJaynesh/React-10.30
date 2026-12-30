import { useState } from "react";

interface BookType {
    id: number,
    book_title: string,
    book_isbn_number: string,
    book_author: string,
    book_price: string,
    book_publish_date: string,
    book_category: string,
    book_image: string,
    book_description: string,
}

export default function AddBookPage() {

    const [book, setBook] = useState<BookType>({
        id: 0,
        book_title: "",
        book_isbn_number: "",
        book_author: "",
        book_price: "",
        book_publish_date: "",
        book_category: "",
        book_image: "",
        book_description: ""
    });

    const onHandleSubmit = (event: any) => {
        event.preventDefault();
    }


    return (
        <div className="py-8">

            {/* Page Header */}
            <div className="mb-8">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
                    Book Management
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    Add New Book
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                    Enter the book details below to add it to your library.
                </p>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                <form onSubmit={onHandleSubmit} className="space-y-6">

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                        {/* Book Title */}
                        <div>
                            <label htmlFor="book_title" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="book_title"
                                name="book_title"
                                placeholder="Enter book title"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {/* ISBN */}
                        <div>
                            <label htmlFor="book_isbn_number" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book ISBN Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="book_isbn_number"
                                name="book_isbn_number"
                                placeholder="Enter book ISBN number"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Author */}
                        <div>
                            <label htmlFor="book_author" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Author <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="book_author"
                                name="book_author"
                                placeholder="Enter book author"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label htmlFor="book_price" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Price (₹) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                id="book_price"
                                name="book_price"
                                placeholder="Enter book price"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Publish Date */}
                        <div>
                            <label htmlFor="book_publish_date" className="mb-2 block text-sm font-semibold text-gray-700">
                                Publish Date
                            </label>
                            <input
                                type="date"
                                id="book_publish_date"
                                name="book_publish_date"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label htmlFor="book_category" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Category <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="book_category"
                                name="book_category"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            >
                                <option value="">Select Category</option>
                                <option value="Biography">Biography</option>
                                <option value="Personal Development">Personal Development</option>
                                <option value="Business">Business</option>
                                <option value="History">History</option>
                                <option value="Science">Science</option>
                                <option value="Arts">Arts</option>
                            </select>
                        </div>

                        {/* Image URL */}
                        <div className="md:col-span-2">
                            <label htmlFor="book_image" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Image URL
                            </label>
                            <input
                                type="text"
                                id="book_image"
                                name="book_image"
                                placeholder="https://example.com/book-image.jpg"
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                            <p className="mt-2 text-xs text-gray-400">
                                Provide a valid image URL for the book cover.
                            </p>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                            <label htmlFor="book_description" className="mb-2 block text-sm font-semibold text-gray-700">
                                Book Description
                            </label>
                            <textarea
                                id="book_description"
                                name="book_description"
                                rows={5}
                                placeholder="Write a short description about this book..."
                                className="w-full resize-none rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                    </div>

                    {/* Form Actions */}
                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">

                        <button
                            type="reset"
                            className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                        >
                            Reset Form
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 hover:shadow-indigo-300 active:scale-[0.98]"
                        >
                            + Add Book
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}
