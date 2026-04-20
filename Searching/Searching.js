import "./searching.css";
import { useState } from "react";
const Searching=()=>{
   const data = [
  { name: "Andhra Pradesh" },
  { name: "Arunachal Pradesh" },
  { name: "Assam" },
  { name: "Bihar" },
  { name: "Chhattisgarh" },
  { name: "Goa" },
  { name: "Gujarat" },
  { name: "Haryana" },
  { name: "Himachal Pradesh" },
  { name: "Jharkhand" },
  { name: "Karnataka" },
  { name: "Kerala" },
  { name: "Madhya Pradesh" },
  { name: "Maharashtra" },
  { name: "Manipur" },
  { name: "Meghalaya" },
  { name: "Mizoram" },
  { name: "Nagaland" },
  { name: "Odisha" },
  { name: "Punjab" },
  { name: "Rajasthan" },
  { name: "Sikkim" },
  { name: "Tamil Nadu" },
  { name: "Telangana" },
  { name: "Tripura" },
  { name: "Uttar Pradesh" },
  { name: "Uttarakhand" },
  { name: "West Bengal" }
];
const [search,setSearch]=useState("");

    return(<>
    <input value={search} onChange={(e)=>{setSearch(e.target.value)}}/>
    {data.filter(child=>child.name.toLowerCase().includes(search.toLowerCase())).map((child,index)=>(
        <div key={index}>{child.name}</div>
    ))}
    </>);
};
export default Searching;