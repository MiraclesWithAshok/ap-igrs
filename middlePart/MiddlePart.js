import AllCards from "../Card/AllCards";
import Financial from "../financial/Financial";
import "./middlePart.css";
const MiddlePart=()=>{
    return(<>
    {/* <h1>dwjk</h1> */}
    <div className="middle-part">
        <div className="left-middle-part"> <AllCards/></div>
        <div className="right-middle-part"><Financial/></div>
        

    </div>
   
    </>);
};
export default MiddlePart;