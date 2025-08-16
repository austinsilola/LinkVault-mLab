import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <input
    className="search-bar"
    type="text"
    placeholder="Search by title, description, link, or tag..."
    value={value}
    onChange={e => onChange(e.target.value)}
  />
);

export default SearchBar;
