
import "./header.css"

const Header=()=>{
    return (
        <>
        {/* <h1>hellooo</h1> */}
        <div className="main-container">
            <div className="first-main-container">
                <div className="left-first-main">
                    <div className="left-img">
                        <img src="https://registration.ap.gov.in/igrs/images/cm-image.png" alt=""/>
                    </div>
                    <div className="left-content">
                        <p className="cm-name">Sri. Nara Chandrababu Naidu</p>
                        <p className="cm-prof">Hon'ble Chief Minister</p>
                        <p className="cm-state">Andhra Pradesh</p>

                    </div>
                </div>
                <div className="middle-first-main">
                    <div className="middle-img">
                        <img src="https://registration.ap.gov.in/igrs/images/AP-govt-logo-new.png" alt=""/>
                    </div>
                    <div className="middle-content">
                    {/* <div className="middle-content-one"> */}
                        <p className="middle-heading">REGISTRATION & STAMPS DEPARTMENT</p>
                        <p className="middle-sub-heading">GOVERNMENT OF ANDHRA PRADESH</p>

                    {/* </div> */}
                    {/* <div className="middle-content-two"> */}
                    {/* </div> */}
                    </div>
                </div>
                <div className="right-first-main">
                    <div className="right-img">
                        <img src="https://registration.ap.gov.in/igrs/images/minister-img.svg" alt=""/>
                    </div>
                    <div className="right-content">
                        <p className="min-name">Sri. Anagani Satya Prasad</p>
                        <p className="min-prof">Hon'ble Minister for Revenue,</p>
                        <p className="min-state">Registration & Stamps</p>
                        
                    </div>
                </div>
            </div>
            <div className="second-main-container">
                <div className="customer-numbers">
                    
                        <button className="help-button">help desk?dial 14544</button>
                        <button className="ask-button">asking bribe?dail 14400</button>
                    
                </div>
                <div className="customer-enterns">
                    <button className="dep-login">department login</button>
                    <button className="ven-login">vendor login</button>

                </div>
            </div>
        </div>



        </>
    );

};
 export default Header;