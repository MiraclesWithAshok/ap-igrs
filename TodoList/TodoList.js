// import {useState} from "react";
// const TodoList=()=>{
// const[input,setInput]=useState("");
// const[showInput,setShowInputs]=useState([]);
// const handleInput=(e)=>{
//    const hndlInput= e.target.value;
//    setInput(hndlInput);

// }
// const handleClick=(e)=>{
//     e.stopPropagation();
//     // console.log(input);
//     const todos=[...showInput,input];
//     setShowInputs(todos);
//     setInput("");

    

// }
// const handledelete=(index)=>{
//     const newTodos=showInput.filter((tod,index1)=>{
//        return(index!==index1)
//     });
//             setShowInputs(newTodos);
        


//     // setShowInputs(newTodos);

// }
//     return(<>
//     <h1>todoList</h1>
//     <form >
//         <input type="text" value={input} onChange={handleInput}/>
//         <input type="button" value="add" onClick={handleClick} />
//          {showInput.map((todo,index)=>(
//         <div key={index}><h3>{todo}{" "}
//         <span onClick={()=>handledelete(index)}>✖{" "}</span>
//         <span>update</span>
//         </h3></div>
//     ))}
//     </form>
   
//         </>)
// };
// export default TodoList;

import { useState } from "react";

const TodoList = () => {
  const [input, setInput] = useState("");
  const [showInput, setShowInputs] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  const handleClick = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    if (isEditing) {
      // update existing todo
      const updatedTodos = showInput.map((todo, index) =>
        index === editIndex ? input : todo
      );
      setShowInputs(updatedTodos);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      // add new todo
      const todos = [...showInput, input];
      setShowInputs(todos);
    }

    setInput(""); // clear after add or edit
  };

  const handleDelete = (index) => {
    const newTodos = showInput.filter((_, index1) => index1 !== index);
    setShowInputs(newTodos);
  };

  const handleEdit = (index) => {
    setInput(showInput[index]); // put the old text into the input box
    setIsEditing(true); // switch to edit mode
    setEditIndex(index); // remember which todo is being edited
  };

  return (
    <>
      <h1>Todo List</h1>
      <form>
        <input type="text" value={input} onChange={handleInput} />
        <input
          type="button"
          value={isEditing ? "Update" : "Add"}
          onClick={handleClick}
        />

        {showInput.map((todo, index) => (
          <div key={index}>
            <h3>
              {todo}{" "}
              <span
                style={{ color: "red", cursor: "pointer" }}
                onClick={() => handleDelete(index)}
              >
                ✖
              </span>{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => handleEdit(index)}
              >
                ✎ Update
              </span>
            </h3>
          </div>
        ))}
      </form>
    </>
  );
};

export default TodoList;
