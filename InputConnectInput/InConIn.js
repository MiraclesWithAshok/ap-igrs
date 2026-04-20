import { useState } from "react";
const InConIn=()=>{
    const datas={
        "select....":[""],
        
       AndhraPradesh: ["Visakhapatnam", "Vijayawada", "Guntur"],
    Telangana: ["Hyderabad", "Warangal", "Karimnagar"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
    TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
    Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
    Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
    UttarPradesh: ["Lucknow", "Varanasi", "Agra"],
    WestBengal: ["Kolkata", "Darjeeling", "Howrah"],
    }
    const subData={
       Visakhapatnam: ["Visakhapatnam North", "Visakhapatnam South"],
    Vijayawada: ["Vijayawada East", "Vijayawada West"],
    Guntur: ["Guntur1", "Guntur2", "Guntur3"],
    Hyderabad: ["Hyderabad Central", "Hyderabad North"],
    Warangal: ["Warangal East", "Warangal West"],
    }
const[input,setInput]=useState([]);
const handleChange=(e)=>{
   const friut= e.target.value;
   setInput(datas[friut]||[]);


}
const[input2,setInput2]=useState([]);
const handleChange1=(e)=>{
   const district= e.target.value;
   setInput2(subData[district]||[]);


}



    return(<>
    <h1>InConIn</h1>
    <div>
<select className="select1" onChange={handleChange}>
    
   
    {Object.keys(datas).map((state,index)=>(
       
        <option key={index} value={state}>{state}</option>
       
    ))}
   

</select>

</div>
  <div>
<select className="select2" onChange={handleChange1}>
    <option>select.</option>
    {input.map((district,index)=>(

 <option key={index} value={district}>{district}</option>
    ))

    }
   
    

</select>

</div>
<div>
<select className="select3">
    <option>select.</option>
    {input2.map((mandal,index)=>(
        <option key={index} value={mandal}>{mandal}</option>
    ))}
   
   
    

</select>

</div>

    </>);
};
export default InConIn;