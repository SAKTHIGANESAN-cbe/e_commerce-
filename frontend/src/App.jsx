import { BrowserRouter, Route, Routes} from "react-router-dom";
import UserRegister from "./pages/user/userRegister";
import Userlogin from "./pages/user/Userlogin";
import AdminDashboard from "./pages/admin/adminDashboard";
function App() {
    return ( 
     
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<UserRegister/>}/>
        <Route path="/login" element={<Userlogin/>} />
        <Route path="/adminlogin" element={<AdminDashboard} />
        
       </Routes>
       </BrowserRouter>




        
     );
}

export default App;