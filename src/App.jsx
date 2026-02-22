import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import Home from "./components/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CourierList from "./pages/CourierList";
import TrackCourier from "./pages/TrackCourier";
import AddCourier from "./pages/AddCourier";

function App() {
  return (
    <>
      <TopBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/couriers" element={<CourierList />} />
        <Route path="/track" element={<TrackCourier />} />
        <Route path="/add" element={<AddCourier />} />
      </Routes>
    </>
  );
}

export default App;