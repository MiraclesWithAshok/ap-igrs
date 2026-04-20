import {useNavigate,useLocation} from "react-router-dom";
import {useState} from "react";
const Slogin=()=>{
    const location=useLocation();
    const navigate=useNavigate();
      const [isReadOnly, setIsReadOnly] = useState(true);
    const[inputText,setInputText]=useState(location.state?.data||"");
const handleEdit = () => {
    // Redirect to the first page and pass data back
    navigate("/", { state: { data: inputText } });
  };
    return(<>
    <div>
 <input type="text" value={inputText} onChange={(e)=>{setInputText(e.target.value)}}  readOnly={isReadOnly}/>
  <br />
        {isReadOnly && (
          <button onClick={handleEdit}>Edit</button>
        )}
    </div>
   
    </>);
};
export default Slogin;
