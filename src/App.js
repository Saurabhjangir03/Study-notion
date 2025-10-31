import "./App.css";
import { Navbar } from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { useState } from "react";

function App() {
  const[isloggedin,setisloggedin]=useState(false)
  return <div className="w-screen  min-h-screen bg-black flex flex-col" >
<Navbar  isloggedin={isloggedin}  setisloggedin={setisloggedin} />

<Routes>
<Route path="/" element={<Home></Home>}></Route>
<Route path="/login" element={<Login isloggedin={isloggedin}  setisloggedin={setisloggedin}></Login>}></Route>
<Route path="/signup" element={<Signup isloggedin={isloggedin} setisloggedin={setisloggedin}></Signup>}></Route>
<Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
</Routes>
  </div>;
}

export default App;
