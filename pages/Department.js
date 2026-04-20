import { useNavigate } from "react-router-dom";
const Department=()=>{
    const navigate=useNavigate();
    return (
        <>
        <h1>this is on department</h1>
        <button onClick={()=>{navigate("/entryKivaccha")}}>entry ki vellu</button>
        </>

    );
};
export default Department;