const InnerSiteMap=({parent,path,openKey,setOpenKey,firstLevelParents,level=1})=>{
    const hasChildren=parent.children&&parent.children.length>0;
    
    // const alwaysOpenParents=["About Us","Act & Rules"];
    // console.log(parentNames);
     
    
        const isOpen =level===1||openKey.startsWith(path+"-")||openKey===path;//update version...


    
// const isOpen = openKey === path;
const handleClick=()=>{
    if(isOpen){
    setOpenKey("");
}
else{
    setOpenKey(path);
}

};
const hasThirdLevelChildren = level === 2 && hasChildren;

    return(<>
    <li  style={{
        border: hasThirdLevelChildren ? "none" : "none", // ✅ red border if has children
        padding: "10px",
        margin: "0",
        boxShadow:level=== 2 && hasChildren ?"0px 0px 1px black":"none",
        background:level=== 2 && hasChildren ?"white":"none",
       listStyle:level===1&&hasChildren?"disc":level===2&&hasChildren?"none":level===3?"circle":"",


      }}>
       <div onClick={hasChildren? handleClick :  undefined} >
        {parent.name}{hasChildren&&(isOpen?"-":"+")}
        </div> 
   
      {hasChildren && isOpen && (
    <ul>
      
            {parent.children.map((child,ind)=>(
                <InnerSiteMap
                 key={`${ind}-${ind}`} 
                parent={child}
                path={`${path}-${ind}`}
                openKey={openKey}
                setOpenKey={setOpenKey}
                firstLevelParents={firstLevelParents}
                 level={level + 1}
                />
            ))}
        
    </ul>
)}
 </li>

    </>);
};
export default InnerSiteMap;