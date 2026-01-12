import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.cca3}`} className="country-card">
      <img 
        src={country.flags?.png || "https://via.placeholder.com/150"} 
        alt={country.name.common} 
      />
      <div className="card-body">
        <h2>{country.name.common}</h2>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Capital:</strong> {country.capital ? country.capital[0] : "N/A"}</p>
      </div>
    </Link>
  );
}
