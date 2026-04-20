import {useState} from "react";
const PTodoList=()=>{
    const[text,setText]=useState("");
    const[password,setPassword]=useState("");
    const[mix,setMix]=useState([]);
    const[show,setShow]=useState(false);
    // const handleChange=(e)=>{
    //     const data=e.target.value;
    //     setText(data);
    //     setPassword(data);

    // }
    const handleAdd=()=>{
        // e.preventDefault();

        // setShow(true);
        // setText("");
        // setPassword("");

// e.preventDefault();
if(!text.trim()&&!password.trim()){return;}
if(editble){
    const newUpdate=mix.map((item,ind)=>ind===editIndex?{text,password}:item);
    setMix(newUpdate);
    setEditIndex(null);
    setEditble(false);

}
else{
    setMix([...mix,{text,password}]);

}

setText("");
setPassword("");
    }
    const handleDelete=(index)=>{
        const remain=mix.filter((item,ind)=>ind!==index);
        setMix(remain);


    }
   
    const[editble,setEditble]=useState(false);
    const[editIndex,setEditIndex]=useState(null);
    const handleEdit=(index)=>{
        setEditble(true);
       const oldText= mix[index].text;
       const oldPassword= mix[index].password;
       setText(oldText);
       setPassword(oldPassword);
       setEditIndex(index);

    }
    return(<>
    <h1>pTodo list</h1>
    <input type="text" value={text} onChange={(e)=>{setText(e.target.value)}}/>
    <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
    <input type="submit" onClick={handleAdd} value={editble?"update":"add"}/>
   {/* {show&&text+" "+password} */}
   
        

    
  <table border="1" style={{ borderCollapse: "collapse", width: "50%" }}>
   {mix.length>0&&(<thead>
        <tr>
            <td>Text</td>
            <td>Password</td>
            <td colSpan={2}>actions</td>
        </tr>
    </thead>
   )}
    <tbody>
        
        {
    mix.map((item,index)=>(

        <tr key={index}>
            <td>{item.text}</td>
            <td>{item.password}</td>
            <td onClick={()=>{handleDelete(index)}}>delete</td>
            <td onClick={()=>{handleEdit(index)}}>update</td>
             </tr>
    ))}
       
    </tbody>
   </table>



   
    </>);
};
export default PTodoList;