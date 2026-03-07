import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./components/LandingPage";
import { ExplorePage } from "./components/ExplorePage";
import { ItemDetailPage } from "./components/ItemDetailPage";
import { DashboardPage } from "./components/DashboardPage";
import { ListItemPage } from "./components/ListItemPage";
import { MapPage } from "./components/MapPage";
import { HowItWorksPage } from "./components/HowItWorksPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { FAQPage } from "./components/FAQPage";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { CategoriesPage } from "./components/CategoriesPage";
import { TrendingPage } from "./components/TrendingPage";
import { NearbyPage } from "./components/NearbyPage";
import { BookingPage } from "./components/BookingPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { BookingConfirmationPage } from "./components/BookingConfirmationPage";
import { MyBookingsPage } from "./components/MyBookingsPage";
import { MessagesPage } from "./components/MessagesPage";
import { FavoritesPage } from "./components/FavoritesPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { SettingsPage } from "./components/SettingsPage";
import { ProfilePage } from "./components/ProfilePage";
import { PrivacyPage } from "./components/PrivacyPage";
import { TermsPage } from "./components/TermsPage";
import { RefundPage } from "./components/RefundPage";
import { SafetyPage } from "./components/SafetyPage";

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
      // Discovery
      { path: "categories", Component: CategoriesPage },
      { path: "trending", Component: TrendingPage },
      { path: "nearby", Component: NearbyPage },
      // Company
      { path: "how-it-works", Component: HowItWorksPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "faq", Component: FAQPage },
      // Auth
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
      // Booking flow
      { path: "book/:id", Component: BookingPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "booking-confirmation", Component: BookingConfirmationPage },
      // User
      { path: "my-bookings", Component: MyBookingsPage },
      { path: "messages", Component: MessagesPage },
      { path: "favorites", Component: FavoritesPage },
      { path: "notifications", Component: NotificationsPage },
      { path: "settings", Component: SettingsPage },
      { path: "profile/:id", Component: ProfilePage },
      { path: "profile", Component: ProfilePage },
      // Legal
      { path: "privacy", Component: PrivacyPage },
      { path: "terms", Component: TermsPage },
      { path: "refund-policy", Component: RefundPage },
      { path: "safety", Component: SafetyPage },
    ],
  },
]);