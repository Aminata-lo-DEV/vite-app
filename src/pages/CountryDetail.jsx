 import { useParams, useNavigate } from "react-router-dom";
 import { useEffect, useState } from "react";

export default function CountryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [borders, setBorders] = useState([]);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${id}`)
      .then(res => res.json())
      .then(data => {
        const countryData = data[0];
        setCountry(countryData);

        // 🔹 Récupérer les pays frontaliers (noms complets)
        if (countryData.borders && countryData.borders.length > 0) {
          fetch(
            `https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(",")}`
          )
            .then(res => res.json())
            .then(borderCountries => setBorders(borderCountries));
        } else {
          setBorders([]);
        }
      });
  }, [id]);

  if (!country) return <p>Loading...</p>;

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  return (
    <div className="country-detail">
      <button onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-content">
        <img src={country.flags.png} alt={country.name.common} />

        <div className="info">
          <h2>{country.name.common}</h2>

          <div className="info-columns">
            <div className="left">
              <p>
                <strong>Native Name:</strong>{" "}
                {Object.values(
                  country.name.nativeName || {
                    official: country.name.common,
                  }
                )[0].official}
              </p>
              <p>
                <strong>Population:</strong>{" "}
                {country.population.toLocaleString()}
              </p>
              <p>
                <strong>Region:</strong> {country.region}
              </p>
              <p>
                <strong>Sub Region:</strong>{" "}
                {country.subregion || "N/A"}
              </p>
              <p>
                <strong>Capital:</strong>{" "}
                {country.capital ? country.capital[0] : "N/A"}
              </p>
            </div>

            <div className="right">
              <p>
                <strong>Top Level Domain:</strong>{" "}
                {country.tld ? country.tld.join(", ") : "N/A"}
              </p>
              <p>
                <strong>Currencies:</strong>{" "}
                {country.currencies
                  ? Object.values(country.currencies)
                      .map(c => c.name)
                      .join(", ")
                  : "N/A"}
              </p>
              <p>
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </div>

          {/* 🔹 BORDER COUNTRIES AVEC NOMS COMPLETS */}
          {borders.length > 0 && (
            <div className="border-countries">
              <strong>Border Countries:</strong>
              <div className="borders-list">
                {borders.map(border => (
                  <button
                    key={border.cca3}
                    onClick={() => navigate(`/country/${border.cca3}`)}
                  >
                    {border.name.common}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 🔹 GOOGLE MAPS (OPTIONNEL MAIS COMME SUR VERCEL) */}
          {country.latlng && (
            <div className="map-container">
              <iframe
                title="Google Map"
                src={`https://maps.google.com/maps?q=${country.latlng[0]},${country.latlng[1]}&z=5&output=embed`}
                loading="lazy"
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
