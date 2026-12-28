import { createBrowserRouter } from "react-router";
import App from "../App";
import HomePage from "../Pages/HomePage";
import AddProductPage from "../Pages/AddProductPage";
import ViewProductPage from "../Pages/ViewProductPage";
import EditProductPage from "../Pages/EditProductPage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                path: 'home',
                Component: HomePage
            },
            {
                path: 'add-product',
                Component: AddProductPage
            },
            {
                path: 'view-product',
                Component: ViewProductPage
            },
            {
                path: 'edit-product/:productId',
                Component: EditProductPage
            }
        ]
    }
]);