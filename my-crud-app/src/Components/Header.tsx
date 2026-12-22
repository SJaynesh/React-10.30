import { NavLink, Link } from "react-router";

const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
        "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
        isActive
            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
    ].join(" ");

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                {/* Brand */}
                <Link to="/home" className="flex items-center gap-2.5 group">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30 transition-transform group-hover:scale-105">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </span>
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        Products
                    </span>
                </Link>

                {/* Nav */}
                <nav className="flex items-center gap-1.5">
                    <NavLink className={linkClass} to="/home">Home</NavLink>
                    <NavLink className={linkClass} to="/add-product">Add Product</NavLink>
                    <NavLink className={linkClass} to="/view-product">View Product</NavLink>
                </nav>
            </div>
        </header>
    );
}