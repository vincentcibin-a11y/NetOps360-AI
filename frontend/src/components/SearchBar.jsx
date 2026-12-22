function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="device-search">Search devices</label>
      <input
        id="device-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Name, IP, type, location or status"
      />
    </div>
  );
}

export default SearchBar;
