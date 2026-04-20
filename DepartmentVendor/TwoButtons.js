import { useNavigate } from "react-router-dom";
const TwoButtons=()=>{
    const navigate=useNavigate();
    return(
        <>
        <h1>hqwdjsksv</h1>
        
        <button onClick={()=>{navigate("/vendor")}}>vendor</button>
        </>
    );
};
export default TwoButtons;