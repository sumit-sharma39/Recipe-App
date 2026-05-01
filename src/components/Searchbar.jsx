import { useState } from "react";
import './search.css';
const SearchBar = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (value.trim()) onSearch(value.trim());
  };

  const handleClear = () => {
    setValue("");
    onSearch("");
  };

  return (
    <div className="searchbar">
      <input
        type="text"
        placeholder="Search recipes…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      {value && (
        <button className="searchbar-clear" onClick={handleClear}>✕</button>
      )}
      <button className="searchbar-btn" onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;