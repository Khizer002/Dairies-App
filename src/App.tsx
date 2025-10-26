import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import NewDairy from "./components/NewDairy";
import Dairy from "./components/Dairy";
import EditDairy from "./components/EditDairy";
import "./components/App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dairy/:id" element={<Dairy />} />
        <Route path="/addDairy" element={<NewDairy />} />
        <Route path="/edit/:id" element={<EditDairy />} />
      </Routes>
    </Router>
  );
}

export default App;