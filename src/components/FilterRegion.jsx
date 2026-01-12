export default function FilterRegion({ region, setRegion }) {
  const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
  
  return (
    <select value={region} onChange={e => setRegion(e.target.value)}>
      <option value="">Filter by Region</option>
      {regions.map(r => <option key={r} value={r}>{r}</option>)}
    </select>
  );
}
