import { Routes, Route } from "react-router-dom";
 
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
 
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import ViewTickets from "./pages/ViewTickets";
 
function App() {
  return (
<>
<Navbar />
 
      <Routes>
<Route path="/" element={<Login />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/create-ticket" element={<CreateTicket />} />
<Route path="/tickets" element={<ViewTickets />} />
</Routes>
 
      <Footer />
</>
  );
}
 
export default App;
