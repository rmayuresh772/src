import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/posts/:id" element={<PostDetails />} />

      <Route path="/404" element={<NotFound />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;