import { useNavigate } from "react-router-dom";
const DepartmentLogin=()=>{
    const navigate=useNavigate();
    
    return(
        <>
        <button onClick={()=>{navigate("/vendor")}}>vendor</button>
         <button onClick={()=>{navigate("/")}}>home</button>
        <h1>this is DepartmentLogin page</h1>
    
        </>
    );
};
export default DepartmentLogin;