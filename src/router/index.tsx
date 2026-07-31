import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/components/layouts/Layout";

import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import NotFound from "@/pages/NotFound";
import ThankYou from "@/pages/Thankyou";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
            {
        path: "/projects",
        element: <Projects />,
      },
                  {
        path: "/thank-you",
        element: <ThankYou />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);