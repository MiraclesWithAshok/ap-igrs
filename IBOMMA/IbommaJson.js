import "./ibomma.css";
import { useState, useEffect } from "react";

const IbommaJson = () => {
  const [data, setData] = useState([]); // all movies from API
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFetched, setIsFetched] = useState(false);

  // ✅ Fetch data from online JSON
  useEffect(() => {
    fetch("https://dummyjson.com/movies") // sample public API
      .then((res) => res.json())
      .then((json) => {
        setData(json.movies); // API returns { movies: [ ... ] }
        setIsFetched(true);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleClick = () => {
    const results = data.filter(
      (item) => item.title.toLowerCase() === search.toLowerCase().trim()
    );
    setFilteredData(results);
    setLoading(true); // hide search bar
  };

  const handleBack = () => {
    setLoading(false);
    setSearch("");
    setFilteredData([]);
  };

  return (
    <>
      <h1>ibomma</h1>

      {/* ✅ Before data loads */}
      {!isFetched ? (
        <p>Loading movies...</p>
      ) : (
        <div>
          {/* Search bar visible only before search */}
          {!loading && (
            <div>
              <input
                type="text"
                value={search}
                onChange={handleChange}
                placeholder="Search movie..."
              />
              <input type="submit" value="Search" onClick={handleClick} />
            </div>
          )}

          {/* Movies Section */}
          <div>
            {loading ? (
              filteredData.length > 0 ? (
                <>
                  {filteredData.map((movie) => (
                    <div key={movie.id}>
                      <span>{movie.title}</span> —{" "}
                      <span>{movie.imdbRating}</span>
                    </div>
                  ))}
                  <button onClick={handleBack}>Back</button>
                </>
              ) : (
                <>
                  <p>No movies found</p>
                  <button onClick={handleBack}>Back</button>
                </>
              )
            ) : (
              data.map((item) => (
                <div key={item.id}>
                  <span>{item.title}</span> —{" "}
                  <span>{item.imdbRating}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default IbommaJson;
