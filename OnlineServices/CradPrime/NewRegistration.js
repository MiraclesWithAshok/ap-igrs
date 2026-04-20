import {useNavigate,Link} from "react-router-dom";

import "./newRegistration.css";
import {useState} from "react";
const NewRegistration=()=>{
    const[username,setUsername]=useState("");//ekkada object anedhi create cheyalli..
        const[mobileNumber,setMobileNumber]=useState("");
        const[aadharNumber,setAadharNumber]=useState("");
        const navigate=useNavigate();
    return(<>
    <h1>New registration</h1>
    {/* <button onClick={()=>{navigate("/")}}>login</button> */}
      {/* <button onClick={()=>{navigate("/NewRegistration")}}>registration</button> */}
<div className="prime-screen">
    <div className="prime-container">
        <div className="prime-heading"><span>New Registration!</span></div>
        <div className="prime-input-container">
           
            <div className="prime-input-heading"><span>username</span></div>
            <div className="prime-input"><input type="text" value={username} onChange={(e)=>{setUsername(e.target.value)}} /></div>
            
        </div>
        <div className="prime-input-container">
           
            <div className="prime-input-heading"><span>mobile number</span></div>
            <div className="prime-input"><input type="text" maxLength={10} value={mobileNumber} onChange={(e)=>{setMobileNumber(e.target.value)}} disabled={aadharNumber.length>0}/></div>
            
        </div>

          <div className="prime-input-container">
           
            <div className="prime-input-heading"><span>aadhar number</span></div>
            <div className="prime-input"><input type="text" maxLength={12} value={aadharNumber} onChange={(e)=>{setAadharNumber(e.target.value)}} disabled={mobileNumber.length>0}/></div>
            
        </div>
         <div>
            <div></div>
            <div></div>
        </div>
         <div>
            <div></div>
            <div></div>
            
        </div>
        <div className="prime-alert-content"><span>Note: Either Aadhaar No. / Email ID / Mobile No. is Mandatory.</span></div>
        <div className="prime-submit-container">
            <div className="prime-otp"><button>send Otp</button></div>
            <div className="prime-submit">
                <div className="prime-submit-content"><span>Already have an account?</span></div>
                <div className="prime-submit-link"><span onClick={()=>{navigate("/user")}}>login</span></div>
            </div>
        </div>
    </div>

</div>
    </>);
};
export default NewRegistration;