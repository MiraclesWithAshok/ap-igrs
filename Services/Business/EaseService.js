import "./easeService.css";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
const EaseService=()=>{
    const navigate=useNavigate();
    const[show,setShow]=useState(false);
    const content={name:"ashok",label:"aadad"};
    const contentObj={features:[{label:"ashokkk",url:"/about"}, {label:"jhhhc",url:"/home"},
        {name:"nnjjj",url:"/contact"},
    ]}
       
    return(<>
   
    
    <div className="service-ease-container"  onMouseLeave={()=>{setShow(false)}} >
        <div className="service-ease-img"><img src="https://registration.ap.gov.in/igrs/images/Services/White/service-ease-of.png"/></div>
        <div className="service-ease-content"><span>{`Ease of Doing Business ${content.name && content.label}`}</span></div>
        <div className="service-ease-icon-container"><span onClick={()=>{setShow(!show)}} >*</span></div>
       {show&&<div className="servie-ease-extra-content">{contentObj.features.map((obj,index)=>(<a href={obj.url}><div key={index}>{obj.label||obj.name}</div></a>))}</div>} 
    </div>
    

    
    </>);
};
export default EaseService;