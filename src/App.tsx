import About from "./pages/About";
import Bg from "./Bg";
import Home from "./pages/Home";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/bg") {
    return <Bg />;
  }

  if (path === "/about") {
    return <About />;
  }

  return <Home />;
}
