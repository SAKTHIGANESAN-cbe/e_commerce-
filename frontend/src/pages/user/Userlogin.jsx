import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
const navigate =  useNavigate();
const location = useLocation();
function Userlogin() {
  const [logindata,setLogindata] = useState({
    email : "",
    password : " "
  })
function handlechange(e){
  e.preventDefault();
  setLogindata(
    ...logindata,{
      [e.target.name]:e.target.value
    }
  )
      
}
function handleSubmit(e){
e.preventDefault();
try{
  const response = await API.post("api/auth/login",logindata);
  if(response.data.success===true){
    navigate(".dashboard",{staate:response.data.message})
  }

}catch{}
}

    
    return (  
     
        <div className=" auto-min-h rounded-lg shadow-md p-6 border border-gray-300 w-1/3 mx-auto mt-1 bg-white">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="email" 
          placeholder="enter email " 
          required name="email" 
          value={email} 
          onChange={handlechange} 
          />

          <input type="password" 
          placeholder="enter password"
          required
          value={password}
          onChange={handlechange} />
          

          <button
          type="submit"
          >
            Submit button 
          </button>




        </form>
    </div>
    );
}

export default Userlogin;