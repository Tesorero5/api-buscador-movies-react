import './SearchBar.css'

function SearchBar({ value, onChange }) {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <svg
        className="search-bar__icon"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        className="search-bar__input"
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Buscar películas..."
        aria-label="Buscar películas"
      />

      <button className="search-bar__button" type="submit">
        Buscar
        <span aria-hidden="true">→</span>
      </button>
    </form>
  )
}

export default SearchBar
