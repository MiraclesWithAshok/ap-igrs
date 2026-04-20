import {useState} from "react";
// import "./menu.css";
const Menu=({parent,path,openKey,setOpenKey})=>{
    
    const hasChildren=parent.children && parent.children.length > 0;//children unadu ani condition 0 kante ekkuva unte a chiildrens unntattu i mean children lo objcet unnatuu
  //  const isOpen=openKey.startsWith(path);
 // "1","1-0-2", ✅
     const isOpen = openKey === path;
     //"1","1-0-2",❌ 
    const handleClick=()=>{
        if(isOpen)
        {
            setOpenKey("");

        }
        else{
            setOpenKey(path);

        }
    }
    return(
        <>
        {/* <li key={index}>{parent.name}</li>     onMouseEnter and onMouseLeave yela... */}
        <li> 
            <div onClick={hasChildren ? handleClick : undefined } style={{ cursor: hasChildren ? "pointer" : "default" }} >
                {parent.name}<span >{hasChildren&&(isOpen?"-":"+")}</span>
            </div>
             {hasChildren && isOpen && (
        <ul>
          {parent.children.map((child, i) => (
            <Menu
              key={i}
              parent={child}
              path={`${path}-${i}`}
              openKey={openKey}
              setOpenKey={setOpenKey}
            />
          ))}
        </ul>
      )}
             
        </li>
        </>
    );
};
export default Menu;