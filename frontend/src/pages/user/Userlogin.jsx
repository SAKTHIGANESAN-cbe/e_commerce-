function Userlogin() {

    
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