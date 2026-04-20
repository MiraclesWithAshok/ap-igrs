import { useNavigate } from "react-router-dom";
import "./vendorLogin.css"; 
import {useState} from "react";
const VendorLogin=()=>{
     const navigate=useNavigate();
     const [aadharValue, setAadharValue] = useState('');
     const [username,setUsername]=useState("");//edhi just data filling ki 
const[loginType,setLoginType]=useState("");
const[otp,setOtp]=useState("");
const [vendor, setVendor] = useState("");
const vendorOptions = ["Select Vendor", "Vendor1", "Vendor2", "Vendor3","vendor4"];
const generateOtp=()=>{
    const newOtp=Math.floor(100000+Math.random()*900000).toString();
    setOtp(newOtp);
}
    return(
        <>

        <button onClick={()=>{navigate("/depart")}}>department</button>
        <button onClick={()=>{navigate("/")}}>home</button>
        <div>
            <form>
            <div>
                <p></p>
            </div>
            <div>
                <label>
                    <input type="radio" value="phonenumber" checked={loginType==="phonenumber"} onChange={(e)=>{setLoginType(e.target.value)}}/>
                    phone
                </label>
                 <label>
                    <input type="radio" value="aadhar" checked={loginType==="aadhar"} onChange={(e)=>{setLoginType(e.target.value)}}/>
                    aadhar
                </label>

            </div>
            <div>
                <p>username</p>
                <input type="text" placeholder="enter the user name" value={username} onChange={(e)=>{setUsername(e.target.value)}}/>
                
            </div>
            <div className="container">
                <p>{loginType}</p>
                <div>
                <input className={`container-input ${loginType==="aadhar"?"aadhar-placeholder":"phonenumber-placeholder"} `} type="text" placeholder={`enter ${loginType}`}  maxLength={loginType === "aadhar" ? 12 : 10} value={aadharValue}
      onChange={(e) => setAadharValue(e.target.value)}/>
                </div>
                 {/* {loginType === "aadhar" && (
    <div className="aadhar-box">
        {aadharValue||"box"}
      
    </div>
  )} */}
                <button className="container-otp" onClick={(e)=>{e.preventDefault();generateOtp();}}>OTP</button>
            </div>
            <span>{otp}</span>
            
            </form>

        </div>
         <div style={{ marginTop: "15px" }}>
        <label>
          <b>Vendor *</b>
          <select
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          >
            {vendorOptions.map((option, index) => (
              <option key={index} value={option === "Select Vendor" ? "" : option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <select value={vendor}
            onChange={(e) => setVendor(e.target.value)} style={{ width: "100%", padding: "8px", marginTop: "5px" }}>
            {vendorOptions.map((option,index)=>
            {return(<option key={index} value={option==="select Vendor"?"":option}>{option}</option>)
            })}
            
        </select>
      </div>



        <h1>this is vendorLogin page</h1>
        </>
    );
};
export default VendorLogin;