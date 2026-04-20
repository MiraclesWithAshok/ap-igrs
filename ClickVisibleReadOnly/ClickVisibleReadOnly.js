import {useState } from "react";
const ClickVisibleReadOnly=()=>{
    const[surname,setSurname]=useState("");
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[visible,setVisible]=useState(false);
    const[visdis,setVisdis]=useState(false);
     const [readonly, setReadonly] = useState(false);
      const handleLogin = () => {
    // show age input and make earlier inputs readonly
    setVisdis(true);
    setReadonly(true);//readOnly={boolean value}
  };
    const inputStyle = (isReadonly) => ({
    backgroundColor: isReadonly ? "#e0e0e0" : "white", // grey when readonly
    // border: "1px solid #ccc",
    // padding: "6px 10px",
    // margin: "5px",
    // borderRadius: "5px",
  });
return(<>
<h1>clickVisibleReadOnly</h1>
<input placeholder="surname" value={surname} onChange={(e)=>{setSurname(e.target.value)}} readOnly={readonly}  style={inputStyle(readonly)}/>

<input type="submit"  onClick={()=>{setVisible(!visible)}}/>
{visible&&<><input placeholder="name" value={name} onChange={(e)=>{setName(e.target.value)}} readOnly={readonly} style={inputStyle(readonly)}/>
<input type="button" value="login" onClick={handleLogin}/></>}
{/*button click cesthe a edhi kanipinchali */}

{visdis&&<input placeholder="age" vale={age} onChange={(e)=>{setAge(e.target.value)}}/>}
{/*login click cesthe a edhi kanipinchali ani before enter cesinavi ika read only avvali */}

<div style={{width:"10%" ,border:"1px solid red",maxWidth:"20px",backgroundColor:"red"}}>haa</div>
</>);
};
export default ClickVisibleReadOnly;
