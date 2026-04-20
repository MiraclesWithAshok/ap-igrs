import { useState } from "react";
const PrTodoList=()=>{
    const [text,setText]=useState("");
    const[eachOne,setEachOne]=useState([]);
    const[editble,setEditble]=useState(false);
    const[editIndex,setEditIndex]=useState(null);
    const handleChange=(e)=>{
       const enterdValue= e.target.value;
       setText(enterdValue);

    }
    const handleAdd=()=>{
        // if(!text.trim())return;
        if(editble){
           const updatedvalue= eachOne.map((item,idx)=>idx===editIndex?text:item);
           setEachOne(updatedvalue);

            setEditble(false);
            setEditIndex(null);

        }
        else{
             setEachOne([...eachOne,text]);
       

        }
         setText("");
       
        
    }
    const handleDelete=(index)=>{
       const remainingValues= eachOne.filter((item,ind)=>ind!==index);
       setEachOne(remainingValues);

    }
    const handleEdit=(index)=>{
        setEditble(true);
        setText(eachOne[index]);
        setEditIndex(index);

    }
    const [count, setCount] = useState(0);
     const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1); // prevent going below 0
  };
    return(<>
    <h1>pr todo list </h1>
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="text"
          value={
            count > 0
              ? `${count}` // 👈 show count inside input
              : text
          }
          onChange={handleChange}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Enter todo..."
        />
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleIncrement}>+</button>
      </div>

    {/* <input type="submit"value={editble?"update":"add"} onClick={handleAdd}  disabled={!text.trim()}/> */}
      {text.trim() && (
        <input
          type="submit"
          value={editble ? "Update" : "Add"}
          onClick={handleAdd}
        />
      )}
  {eachOne.map((item,index)=>(
    <div key={index}>{item}{" "}
    <span onClick={()=>{handleDelete(index)}}>delete</span>{" "}
    <span onClick={()=>{handleEdit(index)}}>update</span>
    <h1>{console.log(item)}</h1> </div>
  ))}
    </>);
};
export default PrTodoList;