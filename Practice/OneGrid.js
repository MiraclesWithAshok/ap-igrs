import "./oneGrid.css";
//in this main key is we didnot give width..its adjust based on the grid of screen...
// import {useState} from "react";
const OneGrid=({ path, openKey, setOpenKey })=>{
    const image="https://registration.ap.gov.in/igrs/images/Services/White/service-ease-of.png";
const content="Ease of Doing Business";
const icon="*";
//  const[show,setShow]=useState(false);
//  const[openKey,setOpenKey]=useState("");
 
 
  const isOpen = openKey === path;

  const handleToggle = () => {
    setOpenKey(isOpen ? "" : path);
  };



    return(<>
    <div className="one-grid"onClick={handleToggle} >
        <div className="one-grid-img"><img src={image} alt="image"/></div>
        <div className="one-grid-content"><span>{content}</span></div>
        <div className="one-grid-icon"><span  >{icon}</span></div>

    {isOpen&&<div className="one-grid-extra-content"></div>}

    </div>
    </>);
};
export default OneGrid;