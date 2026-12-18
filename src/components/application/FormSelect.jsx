import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

const FormSelect = forwardRef(function FormSelect(
  { id, label, options, placeholder, error, value, ...props }, ref
) {
  const selected = options.find(option => String(option.value ?? option) === value);
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <div className="relative">
        {/* A native picker handles input while this label can wrap on small screens. */}
        <span aria-hidden="true" className={cn(
          'pointer-events-none relative z-10 flex min-h-11 items-center py-2 pl-3.5 pr-10 text-base sm:text-sm',
          !selected && 'text-[#A0A2AC]'
        )}>
          {selected?.label ?? selected ?? placeholder}
        </span>
        <select
          {...props}
          ref={ref}
          id={id}
          value={value}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'field-control absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-md border bg-[#151619] text-transparent transition-[border-color,box-shadow] focus:outline-none disabled:opacity-50',
            error ? 'border-red-400/70' : 'border-[#393B41] hover:border-white/35 focus:border-[#FF7135]'
          )}
        >
          <option value="" disabled className="bg-[#151619] text-zinc-400">{placeholder}</option>
          {options.map(option => {
            const value = option.value ?? option;
            return <option key={value} value={value} className="bg-[#151619] text-white">{option.label ?? option}</option>;
          })}
        </select>
        <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#B9BAC1]" />
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-xs text-red-300">{error}</p>}
    </div>
  );
});

export default FormSelect;
