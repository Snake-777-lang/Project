import { Routes, Route, Navigate } from "react-router";
import Login from "./Page/Login";
import Home from "./Page/Home";
import Register from "./Page/Register";
import Flights from './Page/Flights.jsx';
import Layout from "./Page/Layout.jsx";
import Stay from './Page/Stays.jsx';

const App = () => {
  return (
    <Routes>
      <Route  element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/stays" element={<Stay />} />
      </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default App;
