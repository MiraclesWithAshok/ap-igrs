const InnerItems=({index,parent,path,openKey,setOpenKey})=>{
    const hasChildren=parent.children&&parent.children.length>0;
   const isShow = openKey.startsWith(path);
    const handleClick=(e)=>{
        // setIsOpen(!isOpen);
        e.preventDefault();
        e.stopPropagation();//edhi use cesthe a dhani parent ki vellakunda cucukuntundhi
        if(isShow){
            setOpenKey("")
        }
        else{
            setOpenKey(path);
        }


    }
    return(<>
    
    <li >
        <div onClick={hasChildren?handleClick:undefined} key={index}>
            {parent.name}{hasChildren&&(isShow?"-":"+")}
        </div>
        {hasChildren&&isShow&&(
            <ul>
                {parent.children.map((child,idx)=>(
                    <InnerItems key={idx} parent={child} path={`${path}-${idx}`}  openKey={openKey}
              setOpenKey={setOpenKey}/>
                ))}
            </ul>
        )}


    </li>
    </>);
};
export default InnerItems;