import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home, { loader as homeLoader } from "./components/Home";
import Breakfast, { loader as breakFastLoader } from "./components/Breakfast";
import Lunch, { loader as lunchLoader } from "./components/Lunch";
import Dinner, { loader as dinnerLoader } from "./components/Dinner";
import SearchResults, {
  loader as searchLoader,
} from "./components/SearchResults";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home />, loader: homeLoader },
      {
        path: "/breakfast",
        element: <Breakfast />,
        loader: breakFastLoader,
      },
      { path: "/lunch", element: <Lunch />, loader: lunchLoader },
      { path: "/dinner", element: <Dinner />, loader: dinnerLoader },
      {
        path: "/search/:mealName",
        element: <SearchResults />,
        loader: searchLoader,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
