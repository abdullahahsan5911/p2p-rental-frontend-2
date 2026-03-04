import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./components/LandingPage";
import { ExplorePage } from "./components/ExplorePage";
import { ItemDetailPage } from "./components/ItemDetailPage";
import { DashboardPage } from "./components/DashboardPage";
import { ListItemPage } from "./components/ListItemPage";
import { MapPage } from "./components/MapPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "explore", Component: ExplorePage },
      { path: "map", Component: MapPage },
      { path: "item/:id", Component: ItemDetailPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "list-item", Component: ListItemPage },
    ],
  },
]);