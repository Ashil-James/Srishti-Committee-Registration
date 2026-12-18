import { cn } from '../../utils/cn';

export default function ExperienceSelector({ field, disabled, error }) {
  return (
    <fieldset aria-describedby={error ? 'experience-error' : undefined}>
      <legend className="text-sm font-medium">Have you helped organize Srishti before?</legend>
      <p className="mt-1 text-[13px] text-[#A0A2AC]">First-time applicants are welcome.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-[260px]">
        {[true, false].map(answer => (
          <label key={String(answer)} className={cn(
            'flex min-h-11 cursor-pointer items-center gap-3 rounded-md border px-4 text-sm transition-colors focus-within:ring-2 focus-within:ring-orange-400/50',
            field.value === answer
              ? 'border-[#FF7135] bg-[#FF7135]/10'
              : 'border-[#393B41] bg-[#151619] hover:border-white/35',
            disabled && 'cursor-not-allowed opacity-50'
          )}>
            <input
              type="radio"
              name={field.name}
              ref={answer ? field.ref : undefined}
              checked={field.value === answer}
              onChange={() => field.onChange(answer)}
              required
              disabled={disabled}
              aria-invalid={Boolean(error)}
              className="h-4 w-4 accent-[#FF7135]"
            />
            {answer ? 'Yes' : 'No'}
          </label>
        ))}
      </div>
      {error && <p role="alert" id="experience-error" className="mt-2 text-xs text-red-300">{error}</p>}
    </fieldset>
  );
}
