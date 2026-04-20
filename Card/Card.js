import "./card.css";
const Card=({img,content})=>{
    return(<>
    {/* <h1>Card</h1> */}

    {/* <div className="card-screen"> */}
        <div className="card-container">
            <div className="card-image">
                <img src={img} alt="card-image"/>
                </div>
            <div className="card-content">
                <span>{content}</span>
            </div>
        </div>

        
    {/* </div> */}

    </>);

};
export default Card;