import { useState } from "react";
import "./unitRates.css";
const UnitRates=()=>{
    const subDistrict={
        mutukula:["mutukula1","mutukula2"],
        akkapalem:["akkapalem1","akkapalem2"],
        gutlapalli:["gutlapalli1","gutlapalli2"],
    }
     const subMandal={
        mutukula1:["mutukula11","mutukula111"],
        mutukula2:["mutukula22","mutukula222"],

        akkapalem1:["akkapalem11","akkapalem111"],
        akkapalem2:["akkapalem22","akkapalem222"],
        gutlapalli1:["gutlapalli11","gutlapalli111"],
        gutlapalli2:["gutlapalli22","gutlapalli222"],
    }
    const [selectType,setSelectType]=useState("");

    const[mandal,setMandal]=useState([]);
    const handleMandal=(e)=>{
        const mand=e.target.value;
        setMandal(subDistrict[mand]);

    }
     const[village,setVillage]=useState([]);
    const handleVillage=(e)=>{
        const vill=e.target.value;
        setVillage(subMandal[vill]);

    }


    return(<>
    <h1>unit rates</h1>
    <div className="unit-rate-screen">
        <div className="unit-rate-container">
           
            <div className="unit-rate-heading-container">
                <span>Unit Rates</span>
            </div>
            <div className="unit-rate-radio-container">
              <div className="unit-rate-radio-left-container">
                <input type="radio" value="Non" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="Non"}/> <label>Non-agriculture rates</label> 
              </div>
              <div className="unit-rate-radio-right-container">
                <input type="radio" value="Agri" onChange={(e)=>{setSelectType(e.target.value)}} checked={selectType==="Agri"}/> <label>agriculture rates</label> 
              </div>
               
            </div>
            <div className="unit-rate-district-container">
                <label>district</label>
                <select onChange={handleMandal}>
                    <option value="">select district</option>
                    <option value="mutukula">mutukula</option>
                    <option value="akkapalem">akkapalem</option>
                    <option value="gutlapalem">gutlapalem</option>
                </select>
                
            </div>
            <div className="unit-rate-district-container">
                <label>Mandal</label>
                <select onChange={handleVillage}>
                    <option value="">select mandal</option>
                    {mandal.map((man,index)=>(
                        <option key={index} value={man}>{man}</option>
                    )

                    )}
                </select>
                
            </div>
                        <div className="unit-rate-district-container">
                <label>Village</label>
                <select>
                    <option value="">select village</option>
                    {village.map((vil,index)=>(
                        <option key={index} value={vil}>{vil}</option>
                    )

                    )}
                </select>
                
            </div>
              <div className="unit-rate-submit-container">
                <input type="submit" value="get details"/>
            </div>
           
    
            


        </div>
    </div>
    </>);
};
export default UnitRates;