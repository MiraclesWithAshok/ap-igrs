import "./financial.css";
const Financial=()=>{
    return(<>
    {/* <h1>Statistics For The Financial Year (2025-26)</h1> */}
    <div className="screen-container">
        <div className="financial-container">
            <div className="heading-container">
                <p>Statistics For The Financial Year (2025-26)</p>
            </div>
        <div className="all-details-container">


            <div className="details-conatiner">
                <div className="left-side-details">
                    <div className="left-side-heading"><span>Total Revenue</span></div>
                    <div className="left-side-number"><span >4,745.36 Cr</span></div>
                </div>
                <div className="right-side-details">
                    <div className="right-side-heading"><span>Previous Day Revenue</span></div>
                    <div className="right-side-number"><span>8.58 Cr</span></div>
                </div>
            </div>


             <div className="details-conatiner">
                <div className="left-side-details">
                    <div className="left-side-heading"><span>Total Registrations</span></div>
                    <div className="left-side-number"><span >987492</span></div>
                </div>
                <div className="right-side-details">
                    <div className="right-side-heading"><span>Previous Day Registrations</span></div>
                    <div className="right-side-number"><span>3008</span></div>
                </div>
            </div>



             <div className="details-conatiner">
                <div className="left-side-details">
                    <div className="left-side-heading"><span>Avg Time Per Registration</span></div>
                    <div className="left-side-number"><span >2.51 Hours</span></div>
                </div>
                <div className="right-side-details">
                    <div className="right-side-heading"><span>Min. Time Per Registration</span></div>
                    <div className="right-side-number"><span>1.57 Min</span></div>
                </div>
            </div>


             <div className="details-conatiner">
                <div className="left-side-details">
                    <div className="left-side-heading"><span>Auto Mutation</span></div>
                    <div className="left-side-number"><span >168358</span></div>
                </div>
                {/* <div className="right-side-details">
                    <div className="right-side-heading"><span>Previous Day Revenue</span></div>
                    <div className="right-side-number"><span>8.58 Cr</span></div>
                </div> */}
            </div>
         </div>
             {/* <div className="details-conatiner">
                <div className="left-side-details"></div>
                <div className="right-side-details"></div>
            </div>
             <div className="details-conatiner">
                <div className="left-side-details"></div>
                <div className="right-side-details"></div>
            </div>
            <div className="details-conatiner">
                <div className="left-side-details"></div>
                <div className="right-side-details"></div>
            </div> */}
           
        </div>
    </div>


    </>

    );
};
export default Financial;