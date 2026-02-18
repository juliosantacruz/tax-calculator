
import { createBrowserRouter, RouterProvider } from "react-router"
import Home from "../../pages/Home/Home";
import Settings from "../../pages/Settings/Settings"; 
import { ROUTES_DIRECTORY } from "./routesDirectory";
import Layout from "./layout/Layout";

export const AppRouter = () => {

    const router = createBrowserRouter([
        {
            Component: Layout,
            children: [
                { path: ROUTES_DIRECTORY.home.path, Component: Home },
                { path: ROUTES_DIRECTORY.settings.path, Component: Settings },
            ]
        }
    ])

    return <RouterProvider router={router} />
}


