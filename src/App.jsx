import { createBrowserRouter, RouterProvider } from "react-router-dom";
// Impor komponen Home dan fungsi loader-nya
import Home, { loader as homeLoader } from "./pages/Home"; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: homeLoader, // Menghubungkan URL params dengan data komponen
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}