import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import "./App.css";

import Home from "./pages/Home";
import Tools from "./pages/Tools";
import Resources from "./pages/Resources";
import Categories from "./pages/Categories";
import About from "./pages/About";
import ResourceDetail from "./pages/ResourceDetail";
import LearningDetail from "./pages/LearningDetail";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/tools"
          element={<Tools />}
        />

        <Route
          path="/resources"
          element={<Resources />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/resources/:slug"
          element={<ResourceDetail />}
        />

        <Route
          path="/resources/learn/:topic"
          element={<LearningDetail />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;