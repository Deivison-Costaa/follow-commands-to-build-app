import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { Layout } from "./components/Layout";
import { HomeScreen } from "./components/HomeScreen";
import { ModuleScreen } from "./components/ModuleScreen";
import { MatchGame } from "./components/MatchGame";
import { IdentifyGame } from "./components/IdentifyGame";
import { MicroContentCard } from "./components/MicroContentCard";
import { ResultScreen } from "./components/ResultScreen";
import { RankingScreen } from "./components/RankingScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { NotificationsScreen } from "./components/NotificationsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/onboarding",
    Component: OnboardingScreen,
  },
  {
    path: "/game/match",
    Component: MatchGame,
  },
  {
    path: "/game/identify",
    Component: IdentifyGame,
  },
  {
    path: "/micro-content",
    Component: MicroContentCard,
  },
  {
    path: "/result",
    Component: ResultScreen,
  },
  {
    path: "/settings",
    Component: SettingsScreen,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "home", Component: HomeScreen },
      { path: "module/:id", Component: ModuleScreen },
      { path: "ranking", Component: RankingScreen },
      { path: "profile", Component: ProfileScreen },
      { path: "notifications", Component: NotificationsScreen },
    ],
  },
]);
