import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { ToastContainer } from "react-toastify";

export default function App() {

  const navigate = useNavigate();

  useEffect(() => {
    navigate('/home');
  }, []);

  return <>
    <div className="flex min-h-screen flex-col bg-slate-50">

      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
        <ToastContainer />
      </main>


      <Footer />
    </div>
  </>
}