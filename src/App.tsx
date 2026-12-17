import { Route, Routes } from "react-router";
import Home from "./Home.mdx";

export function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </main>
  );
}
