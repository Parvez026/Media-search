import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CollectionPages from "./pages/CollectionPages";
import Navbar from "./components/Navbar";
import { ToastContainer} from "react-toastify";

const App = () => {
  return (
    <div className="bg-gray-950 w-full min-h-screen text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<CollectionPages />} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
