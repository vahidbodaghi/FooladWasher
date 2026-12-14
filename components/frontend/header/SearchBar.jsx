
import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  return (
    <form className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">

      <FiSearch
        size={21}
        className="shrink-0 text-steel"
      />

      <input
        type="search"
        placeholder="جستجوی واشر، پیچ و مهره و محصولات صنعتی..."
        className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
      />

      <button
        type="submit"
        className="shrink-0 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        جستجو
      </button>

    </form>
  );
}
