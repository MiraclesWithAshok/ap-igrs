import "./navMenu.css";
import{useState} from "react";
const NavMenu=()=>{
    const[open,setOpen]=useState(false);
      const [activeIndex, setActiveIndex] = useState(null);
    const[openDiv2,setOpenDiv2]=useState(false);
    const menuItems={item:[{name:"contact"},{name:"home"}]}
     const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
    return(<>
    <h1>menubar</h1>
    <div className="navmenu-screen">
        <div className="navmenu-container">

<div className="navmenu">
    {menuItems.item.map((menu,index)=>{return(<><div key={index} className="each-navmenu"   onClick={() => handleClick(index)}>{menu.name}
                       {activeIndex === index && (
                  <div className="navmenu-extra-content">
                    extra for {menu.name}
                  </div>
                )}

    
    </div>
    
    

    </>)}
   

    )}
     
</div>
{/* 
            <div className="navmenu-home" onMouseEnter={()=>{
                setOpenDiv1(!openDiv1)
            }}  onMouseLeave={()=>{setOpenDiv1(false)}}>home
               {openDiv1&&<div className="navmenu-show-div1"></div>}
            </div>
            <div className="navmenu-about" onMouseEnter={()=>{
                setOpenDiv2(!openDiv2)
            }} onMouseLeave={()=>{setOpenDiv2(false)}}>about
                {openDiv2&&<div className="navmenu-show-div2"></div>}
            </div> */}
           
        </div>
        
    </div>
    </>);
};
export default NavMenu;
