import "./ourVision.css";
const OurVision=()=>{
    const OtherLinks=
        ["Disclaimer","Privacy Policy","Sitemap","Contact us","Zero Poverty","Feedback"];
    return(<>
    <h1>our vision</h1>
    <div className="ourVision-container">
        <div className="ourVision-first-container">
            <div className="ourVision-first-left-container"><span>our vision</span></div>
            <div className="ourVision-first-right-container"><span>The Registration and Stamps Department is age old department functioning way back from the year 1864. The object of the department is to give publicity to the registered documents. Registration of a document is a notice to the public...</span></div>
        </div>
        <div className="ourVision-second-container">
            <div className="ourVision-second-left-container">
            <div className="ourVision-second-left-img-container">
                <img src="https://registration.ap.gov.in/igrs/images/home-footer-about-img.jpg" alt=""/>
            </div>
            </div>
            <div className="ourVision-second-middle-container">
                <div className="ourVision-second-middle-inner-container">
                   <span>About Registration and Stamps Department</span> 
                   <p>The Registration and Stamps Department is age old department functioning way back from the year 1864. The object of the department is to give publicity to the registered documents. Registration of a document is a notice to the public by way of definite recorded information to the world at large to enable public to verify the records and enquire therefrom the right, title and obligations if any on any immovable property.<a href="#">More..</a> </p>    
                </div>
            </div>
            <div className="ourVision-second-right-container">
               <div className="ourVision-second-right-inner-container">
                <span>Other Links</span>
                {/* <ul>
                    <li>Disclaimer</li>
                    <li>Privacy Policy</li>
                    <li>Sitemap</li>
                    <li>Contact us</li>
                    <li>Zero Poverty</li>
                    <li>Feedback</li>
                </ul> */}
                <ul>
                    {OtherLinks.map((links,index)=>{
                        return(<li key={index}>{links}</li>);
                    })}
                </ul>
               </div>
            </div>

        </div>
    </div>
    </>);

};
export default OurVision;