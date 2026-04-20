import "./footer.css";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
const Footer=()=>{
    return(<>
    {/* <h1>footer</h1> */}
    <div className="footer-screen">
        <div className="footer-container">
            <div className="left-side-footer"><span>
Visitors:<img src="https://hitwebcounter.com/counter/counter.php?page=8585996&style=0030&nbdigits=1&type=ip&initCount=0" alt="web counter" style={{ lineHeight:"1"}}/> </span></div>
            <div className="middle-side-footer"><span>Copyright {'\u00A9'} All rights reserved with Registration & Stamps Department, Government of Andhra Pradesh.</span></div>
            <div className="right-side-footer social-icons"><span>Social Media</span>

    <a href="#" target="_blank" rel="noopener noreferrer" ><FaFacebookF style={{cursor:"no-drop"}}/></a>
    <a href="#" target="_blank" rel="noopener noreferrer" ><FaTwitter style={{cursor:"progress"}} /></a>
    <a href="#" target="_blank" rel="noopener noreferrer" ><FaInstagram  style={{cursor:"wait"}}/></a>
  </div>
        </div>
    </div>
    </>);

};
export default Footer;
