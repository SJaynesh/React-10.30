
import { NavLink } from "react-router";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 7v14" />
                            <path d="M3 18V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v13" />
                            <path d="M3 18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
                            <path d="M12 7c-2-2-6-2-9-1" />
                            <path d="M12 7c2-2 6-2 9-1" />
                        </svg>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-gray-900">
                            Book<span className="text-indigo-600">Store</span>
                        </h2>
                        <p className="text-xs font-medium tracking-wide text-gray-500">
                            YOUR DIGITAL LIBRARY
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex items-center gap-2 sm:gap-4">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                            }`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/add-book"
                        className={({ isActive }) =>
                            `rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                            }`
                        }
                    >
                        Add Book
                    </NavLink>

                    <NavLink
                        to="/view-book"
                        className={({ isActive }) =>
                            `rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                            }`
                        }
                    >
                        View Books
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}
