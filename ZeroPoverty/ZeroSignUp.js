import { useState } from "react";
const ZeroSignUp=()=>{
    const[text,setText]=useState({
        userName:"",
        password:"",
        rePassword:"",

    });
    const[error,setError]=useState({});
    const handleChange=(e)=>{
       const{name,value} =e.target;
      setText({...text,[name]:value});

    }
   
    const handleClick=(e)=>{
        e.preventDefault();//page refresh avvakunda vantane..
         let errorMsg={};
        if(!text.userName.trim().length===0){
            console.log("field is empty");
            errorMsg.userName="username is empty";
        }
          if(!text.password||text.password.length < 6) {
      errorMsg.password = "Password must be at least 6 characters";
    }
    else if(!text.rePassword||text.rePassword.length<6){
              errorMsg.rePassword = "Password must be at least 6 characters";
    }
        else if(text.rePassword!==text.password){
        errorMsg.rePassword="enter the same as password"
    }
        setError(errorMsg);
        if(Object.keys(errorMsg).length===0){
            alert("form submitted successfully");
             setText({
        userName:"",
        password:"",
        rePassword:"",

    });
        }
       

    }
    return(<>
    <h1>zero signUp</h1>
    <form onSubmit={handleClick}> 
    <input type="text" placeholder={"enter userName"} name="userName" value={text.userName} onChange={handleChange}/>
    <div>{error.userName}</div>
    <input type="password" placeholder={"enter the password"} name="password" value={text.password} onChange={handleChange}/>{/* name anedhi state lo unna dhaniki same ga undali so same ga lekappothe a state lo adhi undadhhu so yekkada store avvali enter cesina value.. */ }
     <div>{error.password}</div>
    <input type="password" placeholder={"re -enter the password"} name="rePassword" value={text.rePassword} onChange={handleChange}/>
        <div>{error.rePassword}</div>

    <input type="submit"  />
    <div>{error.text}</div>
    </form>
    </>);
};
export default ZeroSignUp;