import { createBrowserRouter } from "react-router";
import App from "../App";
import HomePage from "../pages/HomePage";
import AddBookPage from "../pages/AddBookPage";
import ViewBookPage from "../pages/ViewBookPage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                Component: HomePage
            },
            {
                path: "add-book",
                Component: AddBookPage
            },
            {
                path: "view-book",
                Component: ViewBookPage
            }
        ]
    }
]);