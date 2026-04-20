import React,{useState} from "react";
import { Link } from "react-router-dom";
const DepartmentLogin=()=>{
    const [text,setText]=useState(false);

const[field,setFeild]=useState({
    username:"",
    password:"",
    confirmPassword:"",
});
 const [successMessage, setSuccessMessage] = useState("");
const[errors,setErrors]=useState({});
 const handleChange=(e)=>{
    const{name,value}=e.target;
    // setFeild(e.target.value);
    setFeild({...field,[name]:value});
    


 };
 const handleSubmit=(e)=>{
    e.preventDefault();
    const validationErrors={};//errors messages mottham eppudu e validation error lo unnaee...
     setSuccessMessage("");
    if(!field.username.trim())
    {
        validationErrors.username="username not empty";
    }
     if(!field.password.trim())
    {
        validationErrors.password="password not empty";
    }else if(field.password.length<6){
        validationErrors.password="please enter more than 6";

    }
    if(!field.confirmPassword.trim())
    {
        validationErrors.confirmPassword="mandory enter confirm pass";
    }
    else if(field.confirmPassword!==field.password){
        validationErrors.confirmPassword="please enter same as password";
    }
    setErrors(validationErrors);

    if(Object.keys(validationErrors).length===0){
          setSuccessMessage("registration successfully ✔");
console.log(field);
      // Reset the form
      setFeild({
        username: "",
        password: "",
        confirmPassword: "",
      });
    };





    //   setFeild({
    //   username: "",
    //   password: "",
    //   confirmPassword: "",
    // });  
    // feilds becoms empty after submission..
    

    // console.log(field);
    

 };
     
    return (
        <>
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <p>username</p>
                    <input type="text" name="username" onChange={handleChange} value={field.username}/>
                    {errors.username&&<span>{errors.username}</span>}
                </div>
                 <div>
                    <p>password</p>
                    <input type="password" name="password" onChange={handleChange} value={field.password}/>
                    {errors.password&&<span>{errors.password}</span>}
                </div>
                 <div>
                    <p>confirm password</p>
                    <input type="password" name="confirmPassword" onChange={handleChange} value={field.confirmPassword}/>
                    {errors.confirmPassword&&<span>{errors.confirmPassword}</span>}
                </div>
                <button type="submit">submit</button>
            </form>
             {successMessage && (
        <p style={{ color: "green", marginTop: "10px" }}>{successMessage}</p>
      )}

        </div>

























       {/* <Link to="/{text}"><button ></button></Link>  */}
        {/* <Link to="off"><button>off</button></Link> */}
        
        <Link to={`/${text?"off":"on"}`}><button onClick={()=>{setText(!text)}}>{text?"off":"on"}</button></Link>
        {/* text===on aeithe  <Link to="/on"><button >on</button></Link>  */}
        {/* text===off awithe a <Link to="off"><button>off</button></Link> */}



       
        
        </>

    );
};
export default DepartmentLogin;