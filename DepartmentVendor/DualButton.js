import {useState} from "react";
import { useNavigate } from "react-router-dom";

const DualButton=()=>{
    const [name,setName]=useState(false);
    const navigate=useNavigate();
    
    const handleClick=(e)=>{
        e.preventDefault();

        const newName=!name;
        setName(!name);
        if(newName)
        {
            navigate("/vendor");
        }
        else{
            navigate("/department");
        }
    }
    return(
        <>
        <button onClick={handleClick} >{name?"department":"vendor"}</button>
        </>
    );

};
export default DualButton;