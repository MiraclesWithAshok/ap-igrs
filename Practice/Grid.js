import "./combineGrid.css";
import OneGrid from "./OneGrid";
import { useState } from "react";
// import "./grid.css";
// import "./grid1.css";
// import "./combineGrid.css";
// import OneGrid from "./OneGrid";
// const Grid=()=>{
    // return(<>
    // <div className="combine-grid">
      {/* <div className="half1"> */}
      {/* <OneGrid className="one" path={`${1}`}/>
      <OneGrid className="one" path={`${2}`}/>
       <OneGrid className="one" path={`${3}`}/>
      <OneGrid className="one" path={`${4}`}/> */}
      {/* <OneGrid className="one"/>
      <OneGrid className="one"/>
        <OneGrid className="one"/>
      <OneGrid className="one"/>
      <OneGrid className="one"/>
      <OneGrid className="one"/>
      <OneGrid className="one"/>
      <OneGrid className="one"/> */}
      {/* </div> */}
          {/* <div className="two"><span>hii</span></div> */}
    {/* </div> */}

    {/* <div className="grid-screen">
        <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>
          <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>
          <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>
        <div className="grid-card"></div>

    </div> */}
    
    {/* </>); */}

{/* // }; */}
{/* // export default Grid; */}




const Grid = () => {
  const [openKey, setOpenKey] = useState("");

  return (
    <div className="combine-grid">
      <div className="half1">
        {[1,2,3,4,5,6,7].map((id) => (
          <OneGrid
            key={id}
            path={`${id}`}
            openKey={openKey}
            setOpenKey={setOpenKey}
          />
        ))}
      </div>
      <div className="two"></div>
    </div>
  );
};

export default Grid;
