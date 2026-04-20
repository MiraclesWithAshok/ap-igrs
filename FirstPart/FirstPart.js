import SampleNav from "../SideNavBar/SampleNav";
import Update from "../LatestUpdates/Update";
import Header from "../header/Header";
import Footer from "../Footer/Footer";
import MiddlePart from "../middlePart/MiddlePart";
import "./firstPart.css";
const FirstPart=()=>{
    return(<>
    <div className="firstPart-screen">
        {/* <h1>first part</h1> */}
        <div className="firstPart-heading-container">  <Header/></div>
        <div className="firstPart-navBar_container"><SampleNav/></div>
        <div className="firstPart-scroll-container"><Update/></div>
        <div className="firstPart-service-financial-container"><MiddlePart/></div>
        <div className="firstPart-footer"><Footer/></div>
    </div>

    </>);
};
export default FirstPart;