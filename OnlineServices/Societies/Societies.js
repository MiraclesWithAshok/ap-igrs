import "./societies.css";
import {useNavigate} from "react-router-dom";
const Societies=()=>{
    const navigate=useNavigate();
    return(<>
    <div className="societie-screen">
        <div className="societie-container">
            <div className="societe-login-container"><button onClick={()=>navigate("/")}>Login</button></div>
            <div className="societe-register-container"><button onClick={()=>navigate("/")} >Register</button></div>
        </div>
    </div>

    </>
    );

};
export default Societies;