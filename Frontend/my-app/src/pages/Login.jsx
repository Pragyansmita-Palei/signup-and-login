import React, { useState } from 'react'
import { Link,useNavigate  } from 'react-router-dom'
import { handleError, handleSuccess } from '../utils/utils';


function Login(){
  const [logininfo, setlogininfo] = useState({
    email: '',
    password: ''
})
const navigate = useNavigate();
const handleChange = (e) =>{
  const {name,value} = e.target;
  console.log(name,value);
  const copylogininfo = {...logininfo};
  copylogininfo[name] = value;
  setlogininfo(copylogininfo);
}
console.log('logininfo->',logininfo)

const handleLogin = async(e) =>{
  e.preventDefault();
  const {email,password} = logininfo;
  if( !email || !password  ){
    return handleError("email and password are required")
  }
  try{
     const url= "http://localhost:8080/api/v1/auth/login";
     const response = await fetch(url,{
      method:"POST",
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(logininfo),
     });
     const result = await response.json();
     const {success,message,token,user} = result;
     if(success){
      handleSuccess(message);
      localStorage.setItem("token", token );
      localStorage.setItem("loggedInuser", user.userName);
      setTimeout(()=>{
         navigate('/home')
      },1000)
     }else{
      handleError(message || "login failed")
     }
     console.log(result);
  } catch(err){
    handleError(err);
  }
}
  return(
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
     
          <label htmlFor="email">Email</label>
        <input 
         onChange={handleChange}
        type="email"
        name="email"
        placeholder='enter your email'
        value = {logininfo.email}

        />
          <label htmlFor="password">Password</label>
        <input 
         onChange={handleChange}
        type="password"
        name="password"
        placeholder='enter your password'
        value = {logininfo.password}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login