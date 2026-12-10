import CharacterViewer from "./CharacterViewer";
import About from "./pages/About";
import Home from "./pages/Home";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/c") {
    return <CharacterViewer />;
  }

  if (path === "/about") {
    return <About />;
  }

  return <Home />;
}
