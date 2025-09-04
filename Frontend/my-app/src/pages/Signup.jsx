import React, { useState } from 'react'
import { Link,useNavigate  } from 'react-router-dom'
import { handleError, handleSuccess } from '../utils/utils';


function Signup(){
  const [signupinfo, setsignupinfo] = useState({
    userName: '',
    email: '',
    password: '',
    phone: '',
    address: ''
})
const navigate = useNavigate();
const handleChange = (e) =>{
  const {name,value} = e.target;
  console.log(name,value);
  const copysignupinfo = {...signupinfo};
  copysignupinfo[name] = value;
  setsignupinfo(copysignupinfo);
}
console.log('signupinfo->',signupinfo)

const handleSignup = async(e) =>{
  e.preventDefault();
  const {userName,email,password,phone,address} = signupinfo;
  if(!userName || !email || !password || !phone ){
    return handleError("userName,email ,phone and password are required")
  }
  try{
     const url= "http://localhost:8080/api/v1/auth/register";
     const response = await fetch(url,{
      method:"POST",
      headers:{
        'content-Type': 'application/json'
      },
      body: JSON.stringify({...signupinfo, address: [address]}),
     });
     const result = await response.json();
     const {success,message} = result;
     if(success){
      handleSuccess(message);
      setTimeout(()=>{
         navigate('/login')
      },1000)
     // eslint-disable-next-line no-undef
     }else if(error){
       // eslint-disable-next-line no-undef
       const details = error?.details[0].message;
       handleError(details);
     }else if(!success){
      handleError(message);
     }
     console.log(result);
  } catch(err){
    handleError(err);
  }
}
  return(
    <div className="container">
      <h1>sign up</h1>
      <form onSubmit={handleSignup}>
        <label htmlFor="userName">Name</label>
        <input 
        onChange={handleChange}
        type="text"
        name="userName"
        placeholder='enter your name'
        value = {signupinfo.name}
        />
          <label htmlFor="email">Email</label>
        <input 
         onChange={handleChange}
        type="email"
        name="email"
        placeholder='enter your email'
        value = {signupinfo.email}

        />
          <label htmlFor="phone">Phone</label>
        <input 
         onChange={handleChange}
        type="text"
        name="phone"
        placeholder='enter your phone'
        value = {signupinfo.phone}
        />
          <label htmlFor="address">Address</label>
        <input 
         onChange={handleChange}
        type="text"
        name="address"
        placeholder='enter your address'
        value = {signupinfo.address}

        />
          <label htmlFor="password">Password</label>
        <input 
         onChange={handleChange}
        type="password"
        name="password"
        placeholder='enter your password'
        value = {signupinfo.password}
        />
        <button type="submit">Signup</button>
        
        <span>already have an account?
          <Link to="/login">Login</Link>
        </span>
      </form>
    </div>
  )
}

export default Signup