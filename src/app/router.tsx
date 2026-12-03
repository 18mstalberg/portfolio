import { createBrowserRouter, RouterProvider } from "react-router";
import SiteLayout from "./routes/app/layout";
import PortfolioRoute from "./routes/app/portfolio";
import ProjectRoute from "./routes/app/project";
import LoginRoute from "./routes/auth/login";

const router = createBrowserRouter(
    [
        {
            element: <SiteLayout />,
            children: [
                { path: "/", element: <PortfolioRoute /> },
                { path: "/projects/:projectId", element: <ProjectRoute /> },
            ],
        },
        {
            path: "/login",
            element: <LoginRoute />,
        },
    ],
    {
        basename: "/portfolio",
    },
);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
