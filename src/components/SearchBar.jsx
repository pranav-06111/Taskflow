import { Search, X } from 'lucide-react';

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="relative flex-1">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#777E78]"
        aria-hidden="true"
      />
      <label htmlFor="task-search" className="sr-only">
        Search tasks by title
      </label>
      <input
        id="task-search"
        type="text"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search tasks..."
        className="w-full rounded-xl border border-[#25352D]/12 bg-white py-2 pr-8 pl-9 text-sm text-[#25352D] placeholder:text-[#777E78] transition-colors focus:border-[#25352D]/35 focus:outline-none"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => onSearchChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#777E78] hover:bg-[#F7F8F4] hover:text-[#25352D]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
