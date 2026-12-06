import { useForm } from "react-hook-form";
import {useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../component/registerSchema";
function UserRegister() {
   const navigate = useNavigate();
   const {register ,handleSubmit,formState:{errors} } =useForm({
      resolver : zodResolver(registerSchema)
   })


  
   const onSubmit = (data) => {

    alert("Registration successful!");
    navigate("/login");
   };
    return ( 
        
        
        <div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-1/3 mx-auto mt-10">
          <input type="email" 
          placeholder="enter email " 
          required 
          className="border border-gray-300 rounded-md p-2"
          {...register("email")}
          />
          <p>{errors.email?.message}</p>

          <input type="password" 
          placeholder="enter password"
          required
          className="border border-gray-300 rounded-md p-2"
          {...register("password")}
          />
          <p>{errors.password?.message}</p>


          <input type="tel" 
          placeholder="enter phone number "
          required 
          clsassName="border border-gray-300 rounded-md p-2"
          {...register("phone")}
          />
          <p>{errors.phone?.message}</p>

          <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          type="submit"
          >
            Submit button 
          </button>




        </form>
    </div>);
}

export default UserRegister;