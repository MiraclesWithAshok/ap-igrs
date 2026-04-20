 import {useState} from "react";
 const PraTodoList=()=>{
    const [input,setInput]=useState("");
    const[addInputs,setAddInputs]=useState([]);
    const[editble,setEditble]=useState(false);
    const[editIndex,setEditIndex]=useState(null);
    const handleChange=(e)=>{
       const enteredValue= e.target.value;
        setInput(enteredValue);

    }
    const handleAdd=()=>{
        if (input.trim() === "") return;
        if(editble){
            const editvalue=addInputs.map((value,index)=>editIndex===index?input:value);
setAddInputs(editvalue);
setEditble(false);
setEditIndex(null);

        }
        else{
             //so nuu emi enter cheyyakunda add nokithe a emi print avvakudadhu ani anthe a gani empty dhi space occupying cheyyakudadhu..
        const todo=[...addInputs,input];
        setAddInputs(todo);
      
        

        }
          setInput("");

         

    }
    const handleDelete=(index)=>{
        const afterdeleting=addInputs.filter((_,ind)=>index!==ind);
        setAddInputs(afterdeleting);

    }
    const handleEdit=(index)=>{
        const editValue=addInputs[index];
        // console.log(editValue);
        setInput(editValue);
        setEditble(true);
         setEditIndex(index);
        


    }
    return(<>
    <input type="text" value={input} onChange={handleChange}/>
    <input type="button" value={editble?"update":"add"} onClick={handleAdd}/>
    <div>
        <ul>
            {addInputs.map((eachOne,index)=>(
                <li key={index}>{eachOne} {" "}
                <span style={{border:"1px solid red"}} onClick={()=>{handleDelete(index)}}>delete {" "}</span>
                <span style={{border:"1px solid blue"}} onClick={()=>{handleEdit(index)}}>update {" "} </span>

                </li>

            )

            )}
        </ul>
    </div>
    </>);
};
export default PraTodoList;