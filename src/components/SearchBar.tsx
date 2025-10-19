import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const searchField = e.currentTarget["search"];

    if (!searchField.value.trim()) return;

    navigate(`/search/${searchField.value}`, { replace: true });

    searchField.value = "";
    searchField.blur();
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search Food...."
        name="search"
        className="w-56 rounded-sm border-0 bg-[#323334] px-2 py-1 text-sm text-stone-100 ring ring-red-600 ring-offset-0 outline-none placeholder:text-stone-300"
      />
    </form>
  );
}

export default SearchBar;
