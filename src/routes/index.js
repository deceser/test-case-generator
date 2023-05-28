import MainPage from "../pages/main";
import UiPage from "../pages/ui";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export const publicRoutes = [
  { path: "/", component: MainPage },
  { path: "/ui", component: UiPage },
];
