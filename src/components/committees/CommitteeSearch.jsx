import { Search, X } from 'lucide-react';

export default function CommitteeSearch({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A0A2AC]"
        aria-hidden="true"
      />
      <input
        type="text"
        role="searchbox"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, role, or skill"
        aria-label="Search committees by name, role, or skill"
        className="h-11 w-full rounded-md border border-[#303136] bg-[#151619] pl-10 pr-10 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] field-control transition-[border-color,box-shadow] focus:border-[#FF7135]/60 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search query"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#B9BAC1] transition-colors hover:bg-white/[0.06] hover:text-[#F6F6F4]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
