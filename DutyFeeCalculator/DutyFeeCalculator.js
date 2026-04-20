import "./dutyFeeCalculator.css";
import {use, useState} from "react";
import { useNavigate } from "react-router-dom";
const DutyFeeCalculator=()=>{
    const navigate=useNavigate();
const [boundaries,setBoundaries]=useState({
    north:"",
    south:"",
    east:"",
    west:""

});
const[sidesShow,setSidesShow]=useState(false);//no use values i mean object mottham oka state variable lo pettukoni appudud ah variable lo null lekapothe a print avvadam edhi logic...
 const [savedBoundaries, setSavedBoundaries] = useState(null); // store values for display
const 
handleBoundaries=(e)=>{
    const{name,value}=e.target;
    setBoundaries((prev)=>({
        ...prev,
        [name]:value,

    }))
    


}
 const handleProceed = () => {
    setSavedBoundaries(boundaries); // save current values for display
    setBoundaries({ north: "", south: "", east: "", west: "" }); // clear inputs
  };

    const data={
        
        friut:["apple","mango"],
        gender:["male","female"],

    }
    const subData={
        apple:["greenApple","redApple"],
        mango:["redMango","greenMango"],
        male:["man","boy"],
        female:["women","girl"]


    }
    const sub1Data={
        greenApple:["asdf","asd"],
        redApple:["qw","qwe"],
        redMango:["wer","wert"],
        greenMango:["rty","rtyu"],
        


        
    }
   
    
    const [first,setFirst]=useState([]);
    const [first1,setFirst1]=useState([]);
    const [first2,setFirst2]=useState([]);

    const [first3,setFirst3]=useState([]);
    const [first4,setFirst4]=useState([]);
    const [first5,setFirst5]=useState([]);

    // const [first,setFirst]=useState([]);
    const[tor,setTor]=useState("");
    const[nod,setNod]=useState("");
    const[jrd,setJrd]=useState("");
    const[mandal,setMandal]=useState("");
    const[villagej,setVillagej]=useState("");
    const[jsr,setJsr]=useState("");

    const[village,setVillage]=useState("");
    const[habitation,setHabitation]=useState("");
    const[lbn,setLbn]=useState("");
    const[lbt,setLbt]=useState("");

    const handleChange=(e)=>{
        const eachOne=e.target.value;
        setTor(eachOne);
        setNod("");
       setFirst(data[eachOne]||[]);
       
       setJrd(eachOne);
       setMandal("");

    }
    const handleChange1=(e)=>{
        const eachOne=e.target.value;
       setFirst1(subData[eachOne]||[]);
       setMandal(eachOne);
       setVillagej("");

    }
    const handleChange2=(e)=>{
        const eachOne=e.target.value;
       setFirst2(sub1Data[eachOne]||[]);
       setVillagej(eachOne);
       setJsr("");

    }
    /* */
    const handleChange3=(e)=>{
        const eachOne=e.target.value;
       setFirst3(data[eachOne]||[]);
       setVillage(eachOne);
       setHabitation("");

    }
    const handleChange4=(e)=>{
        const eachOne=e.target.value;
       setFirst4(subData[eachOne]||[]);
       setHabitation(eachOne);
       setLbn("");

    }
    const handleChange5=(e)=>{
        const eachOne=e.target.value;
       setFirst5(sub1Data[eachOne]||[]);
       setLbn(eachOne);
       setLbt("");

    }

    //table
    const [addedRows, setAddedRows] = useState([]); // store added rows//anni values nakudhinilo array  form lo store ayyi unnae
const[edit,setEdit]=useState(false);
const[editIndex,setEditIndex]=useState(null);
const handleAdd = (e) => {
  e.preventDefault();
  if(!village.trim() && !habitation.trim() && !lbn.trim() && !lbt.trim())
    {
        alert(" u r entered nothing data..please select the data");
        return;
    }
    //{ village, habitation, lbn, lbt } so naku all data ekkada undhi...
  if(edit){
   const updated= addedRows.map((value,index)=>editIndex===index?{ village, habitation, lbn, lbt }:value);
    setAddedRows(updated);
    setEditIndex(null);
    setEdit(false);

  }
  else{
    setAddedRows((prev) => [
      ...prev,
      { village, habitation, lbn, lbt },
    ]);

  }
//   if (village && habitation && lbn && lbt) {
//     setAddedRows((prev) => [
//       ...prev,
//       { village, habitation, lbn, lbt },
//     ]);
    // optional: clear selections
    setVillage("");
    setHabitation("");
    setLbn("");
    setLbt("");
  } 
//   else {
//     alert("Please select all fields before adding.");
//   }
// };

const handleDelete=(index)=>{
    // e.preventDefault();
    setAddedRows((prev)=>prev.filter((_,i)=>i!=index));
    

}

const handleEditble=(index)=>{
//      const { village, habitation, lbn, lbt } = addedRows[index];
//   setVillage(village);
//   setHabitation(habitation);
//   setLbn(lbn);
//   setLbt(lbt);
    const editValue=addedRows[index];
    setVillage(editValue.village);
    setHabitation(editValue.habitation);
    setLbn(editValue.lbn);
    setLbt(editValue.lbt);


    setEdit(!edit);
    setEditIndex(index);





}
//alternative ...

// const handleDelete = (indexToDelete) => {
//   const newRows = addedRows.filter((_, i) => i !== indexToDelete);
//   setAddedRows(newRows);
// };



    
    // const handleChange3=(e)=>{
    //     const eachOne=e.target.value;
    //    setFirst(data[eachOne]||[]);

    // }
    const[count,setCount]=useState(0);
   
    const IncreseCount=()=>{
                console.log(count);
        console.log(setCount(((prev)=>prev+1)));


    }
     const decreseCount=()=>{
        setCount((prev)=>(prev>0?prev-1:0));
        

    };
    return(<>
    <h1>DutyFeeCalculator</h1>
    <input  type="submit" value="home" onClick={()=>{navigate("/")}}/>
    <div className="fee-calculator-screen">
        <div className="fee-calculator-container">
            <div className="fee-calculator-heaading-container"><span>heading[]</span></div>
            <div className="fee-calculator-first-container">
                <div className="fee-calculator-first-left-container">
                    <div><span>Type of Registration*[]</span></div>
                    <div>
                        <select value={tor} onChange={handleChange}>
                            <option value="">select..</option>
                            {/* <option value="select1">select1</option>
                            <option value="select2">select2</option> */}
                           { Object.keys(data).map((start1,index)=>(
                                <option key={index}>{start1}</option>
                            ))}

                        </select>
                    </div>
                </div>
                <div className="fee-calculator-first-right-container">
                    <div><span>Nature of Document *[]</span></div>
                    <div>
                        <select value={nod} onChange={(e)=>{setNod(e.target.value)}}>
                                         <option value="">select..</option>
                            {first.map((inner,index)=>(
                                <option key={index}>{inner}</option>
                            ))}

                        </select>
                    </div>

                </div>
            </div>
            <hr style={{width:"100%"}}/>

            <div className="fee-calculator-second-container">
                <div className="fee-calculator-second-left-container">
                    <div><span>Total Consideration Value*[]</span></div>
                    <div style={{position:"relative"}}>
                        <input type="number" value={count} style={{position:"relative"}}  onChange={(e)=>setCount(Number(e.target.value))}/>
                        <div style={{display:"flex",flexDirection:"column",position:"absolute",top:"0px",right:"10px",boxSizing:"content-box"}}>
                            <div style={{width:"10px",height:"15px",cursor:"pointer",backgroundColor:"red",display:"flex",justifyContent:"center",alignItems:"center"}} onClick={IncreseCount}><span>+</span></div>
                            <div onClick={decreseCount} style={{color:"white",width:"10px",height:"15px",cursor:"pointer",backgroundColor:"black",display:"flex",justifyContent:"center",alignItems:"center"}}><span>-</span></div>
                        </div>
                    </div>
                </div>
                <div className="fee-calculator-second-right-container">
                    <div>
                        <label>Is Property Available ?</label>
                        <input type="checkbox"/>
                    </div>
                </div>

            </div>
             <hr style={{width:"100%"}}/>

            <div className="fee-calculator-third-container">
                <div className="fee-calculator-third-up-container">
                
                    <div className="fee-calculator-third-up-left-container">
                        <div><span>Jurisdiction Registration District</span></div>
                        <div>
                             <select value={jrd} onChange={handleChange} >
                                 <option value="">select..</option>
                               { Object.keys(data).map((property,index)=>(
                                    <option key={index} value={property}>{property}</option>
                                ))}
                            </select>
                            </div>
                    </div>
                    <div className="fee-calculator-third-up-right-container">
                        <div><span>Mandal</span></div>
                        <div>
                            <select value={mandal} onChange={handleChange1}>
                                    <option value="">select..</option>
                            {first.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                            </div>

                    </div>
                </div>
                <div className="fee-calculator-third-down-container">
                
                    <div className="fee-calculator-third-down-left-container">
                        <div><span>Village</span></div>
                        <div>
                            <select value={villagej} onChange={handleChange2}>
                                         <option value="">select..</option>
                            {first1.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                            </div>
                    </div>
                    <div className="fee-calculator-third-down-right-container">
                        <div><span>Jurisdiction Sub-Registrar </span></div>
                        <div>
                           <select value={jsr} onChange={(e)=>{setJsr(e.target.value)}}>
                                         <option value="">select..</option>
                            {first2.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                        </div>

                    </div>
                </div>
            </div>

               <hr style={{width:"100%"}}/>

           <div className="fee-calculator-fourth-container">
            <div className="fee-calculator-fourth-up-container">
                
                    <div className="fee-calculator-fourth-up-left-container">
                        <div><span>Type of Property</span></div>
                        <div>
                            <select onChange={handleChange} >
                                 <option value="">select..</option>
                               { Object.keys(data).map((property,index)=>(
                                    <option key={index} value={property}>{property}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="fee-calculator-fourth-up-right-container">
                        <div><span>Land Use</span></div>
                        <div>
                            <select>
                                         <option value="">select..</option>
                            {first.map((inner,index)=>(
                                <option key={index}>{inner}</option>
                            ))}
                                

                            </select>
                        </div>

                    </div>
                    
                </div>
            </div>

               <hr style={{width:"100%"}}/>

            <div className="fee-calculator-proceed-container">
                <form>
                    <input type="submit" value={"\u0C06"}/>
                </form>
            </div>
            <hr style={{width:"100%"}}/>
{/* schedule sub register*/}
            <div className="fee-calculator-fourth-container">
            <div className="fee-calculator-fourth-up-container">
                
                    <div className="fee-calculator-fourth-up-left-container">
                        <div><span>Village</span></div>
                        <div>
                            <select value={village} onChange={handleChange3} >
                                 <option value="">select..</option>
                               { Object.keys(data).map((property,index)=>(
                                    <option key={index} value={property}>{property}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="fee-calculator-fourth-up-right-container">
                        <div><span>Habitation </span></div>
                        <div>
                            <select value={habitation} onChange={handleChange4}>
                                    <option value="">select..</option>
                            {first3.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                        </div>

                    </div>
                                <div className="fee-calculator-fourth-up-left-container">
                        <div><span>Local Body Name</span></div>
                        <div>
                            <select value={lbn} onChange={handleChange5}>
                                         <option value="">select..</option>
                            {first4.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                        </div>
                    </div>
                    <div className="fee-calculator-fourth-up-right-container">
                        <div><span>Local Body Type</span></div>
                        <div>
                            <select value={lbt} onChange={(e)=>{setLbt(e.target.value)}}>
                                         <option value="">select..</option>
                            {first5.map((inner,index)=>(
                                <option key={index} value={inner}>{inner}</option>
                            ))}
                                

                            </select>
                        </div>
<div>
  <input type="submit" value={edit?"update":"add"} onClick={handleAdd}/>
</div>



                    </div>
                    
                </div>

            </div>
            {addedRows.length > 0 && (
  <div style={{ marginTop: "20px" }}>
    <h3>Added Details</h3>
    <table border="1" cellPadding="8" style={{borderCollapse:"collapse"}}>
      <thead>
        <tr>
          <th>Village</th>
          <th>Habitation</th>
          <th>Local Body Name</th>
          <th >Local Body Type</th>
          <th colSpan={2}>actions</th>
        </tr>
      </thead>
      <tbody>
        {addedRows.map((row, index) => (
          <tr key={index}>
            <td>{row.village}</td>
            <td>{row.habitation}</td>
            <td>{row.lbn}</td>
            <td>{row.lbt}</td>
            <td onClick={()=>{handleDelete(index)}} style={{cursor:"pointer","backgroundColor":"red"}}>delete</td>
            <td onClick={()=>{handleEditble(index)}} style={{cursor:"pointer","backgroundColor":"red"}}>update</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

            <hr style={{width:"100%"}}/>
             <div className="fee-calculator-second-container">
                
                <div className="fee-calculator-second-left-container">
                    <div><span>servey no*</span></div>
                    <div><input/></div>
                </div>
                <div style={{display:"flex",whiteSpace:"nowrap"}}><span>Conveyed Extent</span></div>
                
                <div className="fee-calculator-second-left-container">
                    <div><span>acres*</span></div>
                    <div><input/></div>
                </div>
                
                <div className="fee-calculator-second-left-container">
                    <div><span>cents*</span></div>
                    <div><input/></div>
                </div>
                 <div className="fee-calculator-second-left-container">
                    
                    <div><input type="submit" value="add"/></div>{/*add ani kodithe a  */}
                </div>
                </div>
{/*4sides*/}
            <div className="fee-calculator-second-container">
                <div style={{display:"flex",whiteSpace:"nowrap"}}><span>Property Boundary Details</span></div>
                {/* <div className="fee-calculator-second-left-container">
                    <div><span>North side*</span></div>
                    <div><input/></div>
                </div>
                <div className="fee-calculator-second-left-container">
                    <div><span>south side*</span></div>
                    <div><input/></div>
                </div>
                <div className="fee-calculator-second-left-container">
                    <div><span>east side*</span></div>
                    <div><input/></div>
                </div>
                <div className="fee-calculator-second-left-container">
                    <div><span>west side*</span></div>
                    <div><input/></div>
                </div> */}

                {["north","south","east","west"].map((side)=>(
                    <div className="fee-calculator-second-left-container">
                    <div><span>{side.charAt(0).toUpperCase()+side.slice(1)}side*</span></div>
                    <div>
                        <input
                        name={side}
                        value={boundaries[side]}
                        onChange={handleBoundaries} 
                        />
                    </div>
                </div>


                

                ))}

               

            </div>
            <div className="fee-calculator-proceed-container">
                <form>
                    <input type="submit" value="proceed" onClick={(e)=>{e.preventDefault();handleProceed()}}/>
                </form>
            </div>

{savedBoundaries&&<div>
                    <strong>current Vales:</strong>
                    <ul>
                        {Object.keys(savedBoundaries).map((side)=>(
                            <li key={side}>
                                {side.charAt(0).toUpperCase()+side.slice(1)}:{savedBoundaries[side]||"-"}
                            </li>

                        )

                        )}
                    </ul>
                </div>}
             


        </div>
    </div>

    </>);

};
export default DutyFeeCalculator