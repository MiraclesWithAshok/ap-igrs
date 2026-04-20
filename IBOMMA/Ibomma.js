import "./ibomma.css";
import{useState} from "react";
const Ibomma=()=>{

    const[search,setSearch]=useState("");
      const [filteredData, setFilteredData] = useState([]);
      const [loading,setLoading]=useState(false);

     const data = [
    {
        id:1,
      title: "KGaF",
      rating: "10",
    },
    {
        id:2,
      title: "Pushpa",
      rating: "9",
    },
    {
        id:3,
      title: "RaR",
      rating: "9.5",
    },
  ];
  const handleChange=(e)=>{
    const searchName=e.target.value;
    setSearch(searchName);
    setLoading(false);
    
  }
  
  const handleClick = () => {
    const results = data.filter((item) =>
      item.title.toLowerCase()===(search.toLowerCase())
    );
    setFilteredData(results);
    setLoading(true);
  };
    return(<>
    <h1>ibomma</h1>
    <div>
        <div>
            <div>
                <input type="text"  value={search} onChange={(e)=>{handleChange(e)}}/>
                <input type="submit" value="search" onClick={handleClick}/>
            </div>
            <div>
           {loading?(


                filteredData.length>0?(filteredData.map((movie)=>(
                    <div key={movie.id}>
                        <span>{movie.title}</span>
                        <span>{movie.rating}</span>
                    </div>
                    ))
                    ):(<p>no movies found</p>)

                ):(
                    data.map((item)=>(
                        <div key={item.id}>
                            <span>{item.title}</span>
                        </div>
                    ))
                    )};
                    </div>
                    
            
        </div>
    </div>

    
    </>);
};
export default Ibomma;