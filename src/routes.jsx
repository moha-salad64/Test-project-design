import { createBrowserRouter } from "react-router"
import App from "./App"
import Dashboard from "./pages/Dashboard"
import Home from "./pages/Home"
import DashboardPage from "./components/DashboardPage"



export const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children:[
            {
                index: true,
                element: <Home/>
            },
            {
                path: "*",
                element: "<PageNotFound/>"
            },
            {
                path: "/dashboard",
                element: <Dashboard/>,
                children:[
                    {
                        index: true,
                        element: <DashboardPage/>
                    }
                ]
            }

        ]
    }

])