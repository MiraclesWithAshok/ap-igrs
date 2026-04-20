import {useNavigate,Link} from "react-router-dom";
import "./userLogin.css";
import {useState} from "react";
// import React,{useState} from "react";
// import { useNavigate } from "react-router-dom";
const UserLogin=()=>{
     const[text,setText]=useState("");
    const[checkName,setCheckName]=useState("");
    const[username,setUsername]=useState("");
    const[mobileNumber,setMobileNumber]=useState("");
    const navigate=useNavigate();
    const visible=()=>{
        
             if(checkName==="Tidco"||checkName==="CRDA"){
            return (<div className="card-prime-submit-container"> <div className="card-prime-otp"><button type="submit">login</button></div></div>);
             }
             else{
                return(
                 <div className="card-prime-submit-container">
            <div className="card-prime-otp">
                <button>get Otp</button>
                </div>
            <div className="card-prime-submit">
                
                <div className="card-prime-submit-content">
                    <span>Don’t have an account?</span>
                    </div>
                <div className="card-prime-submit-link">
                    <span onClick={()=>{navigate("/")}}>New Registration!</span>
                    </div>
                    </div>
                    
                    </div>
                    
                   
                );
            }
             
    
        
        

    

    
        };

    return(<>
    <h1>user login page</h1>

    <button onClick={()=>{navigate("/")}}>registration</button>
   
   <div className="card-prime-screen">
    <div className="card-prime-container">
        <div className="card-prime-heading"><span>CARD PRIMME</span></div>
        <div className="card-prime-user-login-heading"><span>User Login</span></div>
        <div className="card-prime-input-container">
            <div className="card-prime-radio-buttons">
                 <label><input type="radio" value="email"  onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="email"}/>Email Id</label>
                <label><input type="radio" value="phoneNumber" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="phoneNumber"}/>Mobile Number</label>
                <label><input type="radio" value="aadhar number" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="aadhar number"}/>Aadhar number</label>
                <label><input type="radio" value="Tidco"name="password" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="Tidco"}/>Tidco</label>
                <label><input type="radio" value="CRDA" name="mobile number" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="CRDA"}/>CRDA</label> </div>
            <div className="card-prime-input"><input type="text" placeholder={!checkName?"select the option":checkName==="Tidco"?"enter the password value":checkName==="CRDA"?"enter the mobile number":`enter the ${checkName}`} value={text} onChange={(e)=>{setText(e.target.value)}}/></div>
        </div>
        {/* <div className="card-prime-submit-container"> */}
            {/* <div className="card-prime-otp"><button>get Otp</button></div>
            <div className="card-prime-submit">
                
                <div className="card-prime-submit-content"><span>Don’t have an account?</span></div>
                <div className="card-prime-submit-link"><span onClick={()=>{navigate("/")}}>New Registration!</span></div>
            </div> */}
           
{visible()}
        {/* </div> */}
    </div>
   <div class="circle-border">
  <div class="circle">
    <img src="your-image.png" alt="inside circle" />
  </div>
</div>
   </div>




{/* <div className="prime-screen">
    <div className="prime-container">
        <div className="prime-heading"><span>New Registration!</span></div>
        <div className="prime-input-container">
           
            <div className="prime-input-heading"><span>username</span></div>
            <div className="prime-input"><input type="text" value={username} onChange={(e)=>{setUsername(e.target.value)}} disabled={mobileNumber.length>0}/></div>
            
        </div>
        <div className="prime-input-container">
           
            <div className="prime-input-heading"><span>mobile number</span></div>
            <div className="prime-input"><input type="text" maxLength={10} value={mobileNumber} onChange={(e)=>{setMobileNumber(e.target.value)}} disabled={username.length>0}/></div>
            
        </div>
         <div>
            <div></div>
            <div></div>
        </div>
         <div>
            <div></div>
            <div></div>
        </div>
        <div></div>
        <div className="prime-submit-container">
            <div className="prime-otp"><button>send Otp</button></div>
            <div className="prime-submit">
                <div className="prime-submit-content"><span>Already have an account?</span></div>
                <div className="prime-submit-link"><span onClick={()=>{navigate("/NewRegistration")}}>login</span></div>
            </div>
        </div>
    </div>

</div> */}



    </>);
    
    } ; 

export default UserLogin;