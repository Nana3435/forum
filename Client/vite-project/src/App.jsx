// import React from 'react'

import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import { useEffect } from "react";
// import { checkUser } from "../../../controller/userController";
import axios from "./axiosConfig";

function App() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
async function checkUser() {
  try {
    await axios.get('/users/check', {
    headers: {
  Authorization: 'Bearer '+ token,
}, 
      });
  } catch (error) {
    console.log(error.response);
    navigate('/login');
    
  }

}
  useEffect(() => {
checkUser();
  },[]);



  return (
    <div>
      <Routes> 

      < Route path = '/' element = {<Home/>} />
      < Route path = '/login' element = {<Login/>} />
      < Route path = '/register' element = {<Register/>} />
      </Routes>

      
    </div>
  )
}

export default App;