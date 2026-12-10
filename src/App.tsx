import CharacterViewer from "./CharacterViewer";
import Home from "./pages/Home";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/c") {
    return <CharacterViewer />;
  }

  return <Home />;
}
