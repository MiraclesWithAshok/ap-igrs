import {useState} from "react";
import "./marketValue.css";
const MarketValue=()=>{
    const[selectType,setSelectType]=useState("");
    const [selectDistrict,setSelectDistrict]=useState("")
    const [selectSro,setSelectSro]=useState("")
    const handleReset = () => {
  setSelectDistrict(""); // clear selection
};

    const datas={
        // "select....":[""],
        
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
    const[district,setDistrict]=useState([]);
    const handleChange=(e)=>{
        const sro=e.target.value;
        setSelectDistrict(sro);
        setDistrict(datas[sro]||[]);
        setSelectSro("");

    }
    return(<>
    <h1>market Value</h1>
    <div className="market-value-screen">
        <div className="market-value-container">
            <div className="market-value-district-container">
                <label>district</label>
                <select value={selectDistrict} onChange={handleChange}>
                    <option value="" >select...</option>
                    {Object.keys(datas).map((district,index)=>(
                        <option  value={district} >{district}</option>

                    ))}
                </select>
            </div>
            <div className="market-value-sro-container">
                 <label>sro</label>
                <select value={selectSro} onChange={(e)=>{setSelectSro(e.target.value)}}>
                    <option value="">select...</option>
                    {district.map((sro,index1)=>(
                        <option value={sro}>{sro}</option>

                    ))}
                </select>
            </div>
            {/* <div><input type="submit" onClick={handleReset}></input></div> */}
            <div className="market-value-radio-container">
                
                <div>
                    <input type="radio" value="form1" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="form1"}/><label>Locality Wise Rates-Urban (Form1)</label>
                </div>
                <div>
                    <input type="radio" value="form2" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="form2"}/><label>Urban-Door no. wise Rates (Form2)</label>

                </div>
                <div>
                    <input type="radio" value="form3" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="form3"}/><label>rural Wise Rates-Urban (Form3)</label>
                </div>
                <div>
                    <input type="radio" value="form4" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="form4"}/><label>non-local-Door no. wise Rates (Form4)</label>

                </div>
            </div>
            <div className="market-value-submit-container">
                <input type="submit" value="submit"/>
            </div>
        </div>
    </div>
    </>);
};
export default MarketValue;
// import { useState } from "react";
// import "./marketValue.css";

// const MarketValue = () => {
//   const [selectType, setSelectType] = useState("");
//   const [districtOptions, setDistrictOptions] = useState([]); // for second dropdown
//   const [selectedState, setSelectedState] = useState(""); // first select value
//   const [selectedDistrict, setSelectedDistrict] = useState(""); // second select value

//   const datas = {
//     AndhraPradesh: ["Visakhapatnam", "Vijayawada", "Guntur"],
//     Telangana: ["Hyderabad", "Warangal", "Karimnagar"],
//     Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
//     TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
//     Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
//     Maharashtra: ["Mumbai", "Pune", "Nagpur"],
//     Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
//     Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
//     UttarPradesh: ["Lucknow", "Varanasi", "Agra"],
//     WestBengal: ["Kolkata", "Darjeeling", "Howrah"],
//   };

//   const subData = {
//     Visakhapatnam: ["Visakhapatnam North", "Visakhapatnam South"],
//     Vijayawada: ["Vijayawada East", "Vijayawada West"],
//     Guntur: ["Guntur1", "Guntur2", "Guntur3"],
//     Hyderabad: ["Hyderabad Central", "Hyderabad North"],
//     Warangal: ["Warangal East", "Warangal West"],
//   };

//   const handleStateChange = (e) => {
//     const state = e.target.value;
//     setSelectedState(state);
//     setDistrictOptions(datas[state] || []); // update 2nd dropdown options
//     setSelectedDistrict(""); // 🔥 reset second select value to empty
//   };

//   return (
//     <>
//       <h1>Market Value</h1>
//       <div className="market-value-screen">
//         <div className="market-value-container">
//           {/* State Select */}
//           <div className="market-value-district-container">
//             <label>District</label>
//             <select value={selectedState} onChange={handleStateChange}>
//               <option value="">select...</option>
//               {Object.keys(datas).map((district, index) => (
//                 <option key={index} value={district}>
//                   {district}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* SRO Select */}
//           <div className="market-value-sro-container">
//             <label>SRO</label>
//             <select
//               value={selectedDistrict}
//               onChange={(e) => setSelectedDistrict(e.target.value)}
//             >
//               <option value="">select...</option>
//               {districtOptions.map((sro, index1) => (
//                 <option key={index1} value={sro}>
//                   {sro}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Radio Buttons */}
//           <div className="market-value-radio-container">
//             <div>
//               <input
//                 type="radio"
//                 value="form1"
//                 onChange={(e) => setSelectType(e.target.value)}
//                 checked={selectType === "form1"}
//               />
//               <label>Locality Wise Rates-Urban (Form1)</label>
//             </div>
//             <div>
//               <input
//                 type="radio"
//                 value="form2"
//                 onChange={(e) => setSelectType(e.target.value)}
//                 checked={selectType === "form2"}
//               />
//               <label>Urban-Door no. wise Rates (Form2)</label>
//             </div>
//             <div>
//               <input
//                 type="radio"
//                 value="form3"
//                 onChange={(e) => setSelectType(e.target.value)}
//                 checked={selectType === "form3"}
//               />
//               <label>Rural Wise Rates-Urban (Form3)</label>
//             </div>
//             <div>
//               <input
//                 type="radio"
//                 value="form4"
//                 onChange={(e) => setSelectType(e.target.value)}
//                 checked={selectType === "form4"}
//               />
//               <label>Non-local-Door no. wise Rates (Form4)</label>
//             </div>
//           </div>

//           <div className="market-value-submit-container">
//             <input type="submit" value="Submit" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default MarketValue;
