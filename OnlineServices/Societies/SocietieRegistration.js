import {useState} from "react";
import {useNavigate} from "react-router-dom";
const SocietieRegistration=()=>{
    const navigate=useNavigate();
    const[text,setText]=useState("");
    const selectOption=["select..", "ALLURI SITHARAMA RAJU","ANAKAPALLI","ANANTAPUR","ANNAMAYYA","BAPATLA","CHITTOOR","EAST GODAVARI","ELURU","GUNTUR","KAKINADA","KONASEEMA","KRISHNA","KURNOOL","NANDYAL","NTR","PALNADU","PARVATHIPURAM MANYAM","PRAKASAM","SPS NELLORE","SRI SATHYA SAI","SRIKAKULAM","TIRUPATI","VISAKHAPATNAM","VIZIANAGARAM","WEST GODAVARI","YSR KADAPA"];
    // const[enter,setEnter]=useState("");
    const[option,setOption]=useState("");
    // const[selectEnter,setSelectEnter]=useState("");
    return(<>
    <h1>societie registartion</h1>
    <div>
        <div className="rinput-container"><input type="text" value={text} onChange={(e)=>{setText(e.target.value);
            // if((input.length)>=1){
            //     setEnter(<div><button>get otp</button></div>);
            // }
            // else{
            //     setEnter("");
            // }
          
            // 
            }}
            />
              </div>
              {/* {text.length>=1&&<div><button>get</button></div>} */}
        <div className="rselect-container">
            <select onChange={(e)=>{setOption(e.target.value)}}>
            {
            selectOption.map((option,index)=>(<option key={index} value={option==="select.."?"":option} 
                // if(selectOption.length>=1){
                //     setSelectEnter(<div><button>get otp</button></div>)
                // }
                // else{
                //    setSelectEnter("");
                // }
            >{option}</option>))

            }
        
            
        </select>
        </div>
       
        {/* {option!==""&&(<div><button>get otp</button></div>)} */}

        {/* so options lo data enter aeithe enble avvadam ledha disabled avvadam..****** */}
        {/* *********************************************** */}
        {text.length>=4&&option!==""?
        ( <div className="rotp-container" >
            <div><button style={{"color":"white","background-color":"red"}} >get otp</button></div>

            </div>
        ):
        (<div className="rotp-container">
            <div><button>get otp</button></div>

            </div>
    ) }
    </div>

</>
        
        
    );
};
export default SocietieRegistration;
//onClick={()=>{navigate("/Slogin",{state:{data:text}})}}
