import './index.css'

const SearchBar = ({username, setUsername, onSearch}) => {
  const onEnterSearch = event => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        onKeyDown={onEnterSearch}
        className="search-input"
      />

      <button
        type="button"
        className="search-button"
        onClick={onSearch}
      >
        Search
      </button>
    </div>
  )
}

export default SearchBar