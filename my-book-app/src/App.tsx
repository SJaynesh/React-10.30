
import { Outlet } from "react-router";
import Header from "./components/Header";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto min-h-[calc(100vh-80px)] max-w-7xl px-6 py-8 lg:px-8">
        <Outlet />

        <ToastContainer />
      </main>
    </div>
  );
}
