import "./dutyFee.css";
import{useState} from "react";
const DutyFee=()=>{
    const [selectText ,setSelectText]=useState("");
      const [firstInput, setFirstInput] = useState("");
  const [secondInput, setSecondInput] = useState("");
    const mappingOptions={
        apple:{input1:"ogvvvvvvvvvvvvvvvvvvvv",input2:"gabb araa aaaaaa  aaaaaaaaffff fffffffff ffffff ffffff ffffff fffff fff fff"},
        mango:{input1:"sdfghjklggg gggg ggggg jjjjjjjjj jj jjj jj jjjjjjjj ggg  gggggggggggggggggg",input2:"war2"},
    }
    const handleOptions=(value)=>{
         if (mappingOptions[value]) {
      setFirstInput(mappingOptions[value].input1);
      setSecondInput(mappingOptions[value].input2);
    } else {
      setFirstInput("");
      setSecondInput("");
    }
    }

    return(<>
    <h1>duty fee</h1>
    <div className="fee-screen">
        <div className="fee-container">
            <div className="fee-input-container">
                <div className="fee-label-container"><span>Duty fee and Registration fee Details</span></div>
                <div className="fee-input-select-container"><select className="fee-select-container"onChange={(e)=>{handleOptions(e.target.value)}}>
                    <option>select..</option>
                    <option>apple</option>
                    <option>mango</option>
                    
                    </select></div>
            </div>
            
                <div className="fee-details-container">
                    {/* <div className="fee-details">
                        <div className="fee-details-label-conatiner"><span>% of Stamp Fee</span></div>
                        <div className="fee-input-cone-setup-container">
                            <div className="fee-cone-input"><div className="fee-cone"></div></div>
                            <div className="fee-details-input-container">{firstInput}</div>
                        </div>
                    </div> */}
                    <div className="fee-details-outcome-container">
                        <div className="fee-heading-outcome-container">
                            <span>% of stamp fee</span>
                        </div>
                        <div className="fee-input-outcome-container">
                            
                            <div className="fee-outcome-cone-setup"></div>
                            <div className="fee-input-outcome"><span>{firstInput} </span></div>
                        </div>
                        <hr/>
                    </div>

                
                   
                </div>
                
                
                
                
               

            </div>
        </div>
    


        </>
    );
};
export default DutyFee;