import { useState } from "react";

import { useNavigate } from "react-router-dom";
 
function Login() {
 
  const navigate = useNavigate();
 
  const [username,setUsername] = useState("");
 
  const [password,setPassword] = useState("");
 
  const login = () => {
 
    if(username !== "" && password !== ""){
 
      alert("Login Successful");
 
      navigate("/dashboard");
 
    }
 
    else{
 
      alert("Please enter Username and Password");
 
    }
 
  };
 
  return (
 
    <div style={{padding:"30px"}}>
 
      <h2>IT Help Desk Login</h2>
 
      <input

        type="text"

        placeholder="Username"

        value={username}

        onChange={(e)=>setUsername(e.target.value)}

      />
 
      <br /><br />
 
      <input

        type="password"

        placeholder="Password"

        value={password}

        onChange={(e)=>setPassword(e.target.value)}

      />
 
      <br /><br />
 
      <button onClick={login}>Login</button>
 
    </div>
 
  );
 
}
 
export default Login;
 
function Dashboard(){
 
    return(
 
        <div style={{padding:"30px"}}>
 
            <h2>Dashboard</h2>
 
            <h3>Welcome to IT Help Desk System</h3>
 
            <p>Create and Manage Support Tickets.</p>
 
        </div>
 
    );
 
}
 
export default Dashboard;
 
