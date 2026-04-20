import "./societieUserLogin.css";
import {useNavigate} from "react-router-dom";
import {useState} from "react";
const SocietieUserLogin=()=>{
    const navigate=useNavigate();
    const [aadhar,setAadhar]=useState("");

     const randomCaptch=Math.random().toString(36).substring(2, 8).toUpperCase();
    const[captch,setCaptch]=useState(randomCaptch);
    const[captchInput,setCaptchInput]=useState("");
    const [aadharMsg,setAadharMsg]=useState("");
    const[error,setError]=useState("");

    const handleSendOtp=()=>{
        if(captchInput.length!==6)
        {
            // alert("captch must be 6 characters");
            const errorMsg="captch must be 6 characters";
            setError(errorMsg);
            return"";
        }
        else if(captch===captchInput){
            // alert("captch is correct");
            const errorMsg="captch is correct";
            setError(errorMsg);
            return"";
            setCaptchInput("");
            generateCaptch();
        }
        else{
            // alert("captch is incorrect");
             const errorMsg="captch is incorrect";
            setError(errorMsg);
            setCaptchInput("");

        }
    };
    // if(captch===captchInput&&captchInput.length==6){
    //     window.alert("your enter corret");
    //     setCaptchInput("");

        
    // }else if(captchInput.length==6){
    //             window.alert("your not correct");

    // }
    
    const generateCaptch=()=>{
        const newCaptch=Math.random().toString(36).substring(2, 8).toUpperCase();
        setCaptch(newCaptch);
    }
    return(<>
    <h1>userLogin</h1>
    <div className="societie-user-login-screen">
        <div className="societie-user-login-container">
            <div className="societie-user-login-heading"><span>User Login</span></div>
            <div className="societie-user-login-input-container">
                <div className="societie-user-login-input-heading"><span>Aadhaar Number</span></div>
                <div className="societie-user-login-input"><input type="text" value={aadhar} onChange={(e)=>{ const input =e.target.value;setAadhar(input);
                    if(input.length===12){
                            setAadharMsg(<><div className="societie-user-login-otp"><button onClick={handleSendOtp}>send Otp</button></div>
                                 <div className="societie-user-login-submit-link-container">
                    <div className="societie-user-login-sumbit-content"><span>Already have an account?</span></div>
                    <div className="societie-user-login-submit-link"><span >New Registration!</span></div>
                </div>
                </> 
                            )}
                        else{
                            setAadharMsg(<><div className="societie-user-login-otp-starting"><button>get otp</button></div>
                            <div className="societie-user-login-submit-link-container">
                    <div className="societie-user-login-sumbit-content"><span>Already have an account?</span></div>
                    <div className="societie-user-login-submit-link"><span onClick={()=>{navigate("/")}}>New Registration!</span></div>
                </div></>);

                        }
                    }
                
            } maxLength={12}/></div>
            {/* {aadharMsg&& (
  <div style={{ color: "green", fontSize: "14px", marginTop: "5px" }}>
    {aadharMsg}
  </div>
)} */}
            </div>
            <div className="societie-user-login-captch-container">
                <div className="societie-user-login-generate-captch"><label>{captch}</label></div>
                <div className="societie-user-login-generate-img"><span onClick={generateCaptch}>*</span></div>
                <div className="societie-user-login-captch-input"><input type="text" value={captchInput} onChange={(e)=>{setCaptchInput(e.target.value)}}/></div>
                <div style={{color:"red",fontSize:"14px"}}>{error}</div>

            </div>
            <div className="societie-user-login-submit-container">
                {/* <div className="societie-user-login-otp-starting"><button>get otp</button></div> */}
               {/* {aadharMsg?<>{aadharMsg}</>: <div className="societie-user-login-otp-starting"><button>get otp</button></div>} */}
                {/* <div className="societie-user-login-submit-link-container"> */}
                    {/* <div className="societie-user-login-sumbit-content"><span>Already have an account?</span></div> */}
                    {/* <div className="societie-user-login-submit-link"><span onClick={()=>{navigate("/")}}>New Registration!</span></div> */}
                {/* </div> ............... e kindha dhi enti ante onchange tho ralete avvakunda kindha dhi ra ani ...adhi on chnage aeithe emi avvalo adhi nenu ah onChnage moment ni oka state lo store cesukunna ...*/}
                {aadharMsg?<>{aadharMsg}</>:<><div className="societie-user-login-otp-starting"><button>get otp</button></div>
                            <div className="societie-user-login-submit-link-container">
                    <div className="societie-user-login-sumbit-content"><span>Already have an account?</span></div>
                    <div className="societie-user-login-submit-link"><span >New Registration!</span></div>
                </div></>}
                {/* <div className="prime-submit-container">
            <div className="prime-otp"><button>send Otp</button></div>
            <div className="prime-submit">
                <div className="prime-submit-content"><span>Already have an account?</span></div>
                <div className="prime-submit-link"><span onClick={()=>{navigate("/userLogin")}}>login</span></div>
            </div> */}
        {/* </div> */}
            </div>
        </div>
    </div>
    </>);
};
export default SocietieUserLogin;