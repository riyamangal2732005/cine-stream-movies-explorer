import { useState } from "react";

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");
        const handleChange = (e) => {
            const value = e.target.value;
            setQuery(value);

            onSearch(value);
        };

        return (
            <input type="text" placeholder="Search movies..." value={query} onChange={handleChange}/>
        );
};

export default SearchBar;