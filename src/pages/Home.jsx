import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import FilterRegion from "../components/FilterRegion";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,cca3")
      .then(res => res.json())
      .then(data => {
        const sorted = Array.isArray(data)
          ? data.sort((a, b) => a.name.common.localeCompare(b.name.common))
          : [];
        setCountries(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase()) &&
    (region ? c.region === region : true)
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div className="home">
      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterRegion region={region} setRegion={setRegion} />
      </div>
      <div className="countries-grid">
        {filtered.map(c => <CountryCard key={c.cca3} country={c} />)}
      </div>
    </div>
  );
}
