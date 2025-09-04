import React, { useEffect ,useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { handleSuccess } from '../utils/utils';

function Home(){
  const [loggedInuser,setloggedInuser] = useState('');
  const navigate = useNavigate();
  useEffect(()=>{
    setloggedInuser(localStorage.getItem('loggedInuser'))
  },[])
  const handleLogout = () =>{
   localStorage.removeItem('token');
   localStorage.removeItem('loggedInuser');
   handleSuccess('user loggedout');
   setTimeout(() => {
    navigate('/login');
   }, 1000);
  }

  return(
    <div>
      <h1>{loggedInuser}</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Home