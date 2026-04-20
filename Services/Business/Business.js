import "./business.css";
import {useState} from "react";
const Business=()=>{
    const[content,setContent]=useState(false);
    
    // const contentHover=()=>{
    //     setContent(<span>aadadaddddd</span>);
    // }
    // const contentHoverLeave=()=>{
    //     setContent(null);
    // }
    const dynamic="vnxlamxssss";
    return(<>
    <h1>business</h1>
    
        <div className="business-container">
            <div className="first-box" onMouseEnter={()=>setContent(true)

            } onMouseLeave={()=>setContent(false)}>
                
               

            </div>
            <div>
                {content&& <div className="middle-box" onMouseEnter={()=>setContent(true)} onMouseLeave={()=>setContent(false)}>{dynamic}</div> }                              
            </div>


        </div>
<div className="main">
    <div className="cone-main"><div className="cone"></div></div>
<div className="input-main"><div className="input">sdfghsssjjj jj j j jj jjjjjjjjjjjjjjjjjjjjj jjjjjjjj   j j   j j j     jjjjjjjjjjjjjjjj  jjjjjjjjjjjjjj  jjjjjjjjjjjjjjjjj  jjjjjjjjjjjjjj  jjjjjjjjjjjjj   jjjjjjjjjjjjhhhhhhhhhh hhhhhhhh hhhhhh h h hhhh     hj</div></div>

</div>   
    

    </>);
};
export default Business;