import {useNavigate} from "react-router-dom";
import {useState} from "react";
import "./societieInRegistration.css";
const SocietieInRegistration=()=>{
const[error,setError]=useState("");
   const randomCaptch=Math.random().toString(36).substring(2, 8).toUpperCase();
    const[captch,setCaptch]=useState(randomCaptch);
    const[captchInput,setCaptchInput]=useState("");

 
     const handleSendOtp=()=>{
        if(captchInput.length!==6)
        {
            // alert("captch must be 6 characters");
            const errorMsg="captch must be 6 characters";
            setError(errorMsg);
            return"";
        }
        if(captch===captchInput){
            // alert("captch is correct");
            const errorMsg="captch is correct";
            setError(errorMsg);
            // return"";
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
      const generateCaptch=()=>{
        const newCaptch=Math.random().toString(36).substring(2, 8).toUpperCase();
        setCaptch(newCaptch);
    }
    const[societyName,setSocietyName]=useState("");
    const[district,setDistrict]=useState("");
    const[firstName,setFirstName]=useState("");
    const[emailId,setEmailId]=useState("");
     const[reEmailId,setReEmailId]=useState("");
    const[lastName,setLastName]=useState("");
    const[societyMsg,setSocietyMsg]=useState(false);
    const[districtMsg,setDistrictMsg]=useState(false);
    const[oneError,setOneError]=useState({});

       const handleErrorsOn=()=>{
        let allErrors={};
        if(societyName.length<=4){
            allErrors.society="please enter above 4 char";
            // setOneError(allErrors);

        }if(district.length<=4)
        {
            allErrors.district="please enter above 4 char";
            // setOneError(allErrors);

        }
        if(firstName.length<=4)
        {
            allErrors.first="please enter above 4 char";
            // setOneError(allErrors);

        }
    
        if(lastName.length<=4)
        {
            allErrors.last="please enter above 4 char";
            // setOneError(allErrors);

        }
        
        if(emailId.length<=4)
        {
            allErrors.email="please enter above 4 char";
            // setOneError(allErrors);

        }
        
        if(reEmailId!==emailId)
        {
            allErrors.reEmail="please enter same as email input";
            // setOneError(allErrors);

        }
        
        
        
        
        // else{
        //     setOneError({});

        // }
        setOneError(allErrors);
        // return Object.keys(allErrors).length===0;

    };

    let enbleBasedOnInputContent;//edhi emoo if use cheyyali ante a bayata rase code..*****
    if(district.length>=2&&societyName.length>=2&&firstName.length>=2&&lastName.length>=2&&emailId.length>=2&&reEmailId.length>=2&&captchInput.length>=1){
      enbleBasedOnInputContent= <> <div className="societie-in-reg-submit-container">
                <div className="societie-in-reg-otp-container"><button onClick={()=>{const isValid = handleErrorsOn();
  if (isValid) {
    handleSendOtp();
  }}}>get otp</button></div>
                <div className="societie-in-reg-submit-link-container">
                    <div className="societie-in-reg-submit-content"><span>Already have an account?</span></div>
                    <div className="societie-in-reg-sumbit-link"><span>New Registration!</span></div>
                </div>
            </div></>  ;

    }else{
        enbleBasedOnInputContent=<> <div className="societie-in-reg-submit-start-container">
                <div className="societie-in-reg-start-otp-container"><button>get otp</button></div>
                <div className="societie-in-reg-submit-start-link-container">
                    <div className="societie-in-reg-submit-start-content"><span>Already have an account?</span></div>
                    <div className="societie-in-reg-sumbit-start-link"><span>New Registration!</span></div>
                </div>
            </div></>;


    };
    return(<>
    <h1>societie In Registration</h1>
    <div className="societie-in-reg-screen">
        <div className="societie-in-reg-container">
            <div className="societie-in-reg-heading"><span>New Registration!</span></div>
            <div className="societie-in-reg-mandotary-content"><span>All fields are mandatory</span></div>
            <div className="societie-in-reg-input-container">
               
                    <div className="societie-in-reg-input-left-container">
                        <div className="societie-in-reg-input-left-heading"><span>Society Name</span></div>
                        <div className="societie-in-reg-input-left-input"><input type="text" value={societyName} onChange={(e)=>{setSocietyName(e.target.value)
                      }} />
                      </div>
                        <div><span>{oneError.society}</span></div>
                        
                    </div>
                    <div className="societie-in-reg-input-right-container">
                        <div clasName="societie-in-reg-input-right-heading" ><span>District</span></div>
                        <div className="societie-in-reg-input-right-input"><input type="text" onChange={(e)=>{setDistrict(e.target.value)
                                
                        }} /></div>
                        <div><span>{oneError.district}</span></div>
                     
                    </div>
                    
            </div>

             <div className="societie-in-reg-input-container">
               
                    <div className="societie-in-reg-input-left-container">
                        <div className="societie-in-reg-input-left-heading"><span>FirstName</span></div>
                        <div className="societie-in-reg-input-left-input"><input type="text" value={firstName} onChange={(e)=>{setFirstName(e.target.value)
                      }} />
                       </div>
                        <div><span>{oneError.first}</span></div>
                       
                    </div>
                    <div className="societie-in-reg-input-right-container">
                        <div clasName="societie-in-reg-input-right-heading" ><span>LastName</span></div>
                        <div className="societie-in-reg-input-right-input"><input type="text" onChange={(e)=>{setLastName(e.target.value)
                                
                        }} /></div>
                        <div><span>{oneError.last}</span></div>
                     
                    </div>
                    
            </div>

            <div className="societie-in-reg-input-container">
               
                    <div className="societie-in-reg-input-left-container">
                        <div className="societie-in-reg-input-left-heading"><span>EmailId</span></div>
                        <div className="societie-in-reg-input-left-input"><input type="text" value={emailId} onChange={(e)=>{setEmailId(e.target.value)
                      }} />
                       </div>
                       <div><span>{oneError.email}</span></div>
                       
                    </div>
                    <div className="societie-in-reg-input-right-container">
                        <div clasName="societie-in-reg-input-right-heading" ><span>Re-enter emailId</span></div>
                        <div className="societie-in-reg-input-right-input"><input type="text" onChange={(e)=>{setReEmailId(e.target.value)
                                
                        }} />  </div> 
                        <div><span>{oneError.reEmail}</span></div></div>
                     
                   
                    
            </div>

            

           

            
           

              <div className="societie-in-reg-captch-container">
                <div className="societie-in-reg-generate-captch"><label>{captch}</label></div>
                <div className="societie-in-reg-generate-img"><span onClick={generateCaptch}>*</span></div>
                <div className="societie-in-reg-captch-input"><input type="text" value={captchInput} onChange={(e)=>{setCaptchInput(e.target.value)}}/></div>
                <div style={{color:"red",fontSize:"14px"}}>{error}</div>{/* BASIC CODE EDHI...*/}

            </div>
            {/* e kindha code emo jsx lopala rayalai ante aif tho rayakudadhu teranary use cheyyali****** */}
             {/* {(district.length>=2&&societyName.length>=2)?
                           (<> <div className="societie-in-reg-submit-container">
                <div className="societie-in-reg-otp-container"><button>get otp</button></div>
                <div className="societie-in-reg-submit-link-container">
                    <div className="societie-in-reg-submit-content"><span>Already have an account?</span></div>
                    <div className="societie-in-reg-sumbit-link"><span>New Registration!</span></div>
                </div>
            </div></> )
                        
                        :(<> <div className="societie-in-reg-submit-start-container">
                <div className="societie-in-reg-start-otp-container"><button>get otp</button></div>
                <div className="societie-in-reg-submit-start-link-container">
                    <div className="societie-in-reg-submit-start-content"><span>Already have an account?</span></div>
                    <div className="societie-in-reg-sumbit-start-link"><span>New Registration!</span></div>
                </div>
            </div></>)
                            
                            
                        } */}
                        {enbleBasedOnInputContent}

           
        </div>
    </div>


    </>);
};
export default SocietieInRegistration;
//disabled={district>=1}
//disabled={societyName>=1}