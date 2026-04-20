import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
const DocumentEntry=()=>{
    const[text,setText]=useState("");
    const[checkName,setCheckName]=useState("");
    const[inputOne,setInputOne]=useState("");
    const[inputTwo,setInputTwo]=useState("");
    const navigate=useNavigate();

    // const placeholder=[email:""]
    // let placeholderText;
    // if(!checkName){
    //     placeholderText="select above option"
    // }
    // else if(checkName==="Tidco"){
    //     placeholderText="enter the password"
    // }
    // else if(checkName==="CRDA") ...this is one way variable lo store cesukoni dhanini ah place holder lo pettadam..
    // {
    //     placeholderText="enter the phone number"
    // }
    // else{
    //     placeholderText=`enter ${checkName}`;
    // }
    // {!checkName?"select the option":checkName==="Tidco"?"enter the tidco value":checkName==="CRDA"?"enter the crda value":`enter the ${checkName}`}
    //disabled={true} ante editable kadhu ani...
    //disabled={false} ante editable ani...
    //disabled={inputTwo.length>0}
    //disabled={inputOne.length>0}
    //ela unte oka dhanilo data enter cesthe a inko dhanilo disabled avuthundhi...
    return(<>
    <h1>document entry</h1>
    <div>
        <form>
            <input type="text" onChange={(e)=>{setInputOne(e.target.value)}} disabled={inputTwo.length>0} />
            <input value={inputTwo} onChange={(e)=>{setInputTwo(e.target.value)}} disabled={inputOne.length>0}/>

        </form>
    </div>
    
    <div>
        <div>
            <div><span></span></div>
            <div><span></span></div>
            {/* <form> */}
            <div>
                <label><input type="radio" value="email"  onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="email"}/>Email Id</label>
                <label><input type="radio" value="phoneNumber" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="phoneNumber"}/>Mobile Number</label>
                <label><input type="radio" value="aadhar number" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="aadhar number"}/>Aadhar number</label>
                <label><input type="radio" value="Tidco"name="password" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="Tidco"}/>Tidco</label>
                <label><input type="radio" value="CRDA" name="mobile number" onChange={(e)=>{setCheckName(e.target.value)}} checked={checkName==="CRDA"}/>CRDAr</label> 
            </div>
            <div><input type="text" placeholder={!checkName?"select the option":checkName==="Tidco"?"enter the password value":checkName==="CRDA"?"enter the mobile number":`enter the ${checkName}`} value={text} onChange={(e)=>{setText(e.target.value)}}/></div>
            <button >document ki vellu</button>
            <div>
                <div></div>
                <div></div>
            </div>
            {/* </form> */}
        </div>

    </div>
    </>);

};
export default DocumentEntry;