import { Link } from "react-router-dom";
 
function Navbar() {
  return (
<nav style={{
      backgroundColor: "#1976d2",
      padding: "15px",
      display: "flex",
      gap: "20px"
    }}>
<Link style={{color:"white",textDecoration:"none"}} to="/">Login</Link>
 
      <Link style={{color:"white",textDecoration:"none"}} to="/dashboard">
        Dashboard
</Link>
 
      <Link style={{color:"white",textDecoration:"none"}} to="/create-ticket">
        Create Ticket
</Link>
 
      <Link style={{color:"white",textDecoration:"none"}} to="/tickets">
        View Tickets
</Link>
</nav>
  );
}
 
export default Navbar;
