import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Kids } from "./pages/Kids";
import { Give } from "./pages/Give";
import { NewHere } from "./pages/NewHere";
import { NotFound } from "./pages/NotFound";
import { Story } from "./pages/Story";
import { Sundays } from "./pages/Sundays";
import { WhatsOn } from "./pages/WhatsOn";
import { Youth } from "./pages/Youth";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sundays" element={<Sundays />} />
          <Route path="new" element={<NewHere />} />
          <Route path="story" element={<Story />} />
          <Route path="kids" element={<Kids />} />
          <Route path="youth" element={<Youth />} />
          <Route path="whats-on" element={<WhatsOn />} />
          <Route path="give" element={<Give />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
