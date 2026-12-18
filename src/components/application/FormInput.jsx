import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const FormInput = forwardRef(function FormInput(
  {
    id,
    label,
    required = false,
    error,
    hint,
    className,
    type = 'text',
    ...props
  },
  ref
) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-center justify-between text-sm font-medium text-[#F6F6F4]"
      >
        {label}
      </label>

      <input
        ref={ref}
        required={required}
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [hint ? hintId : null, error ? errorId : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
        className={cn(
          'h-11 w-full rounded-md border bg-[#151619] px-3.5 text-sm text-[#F6F6F4] placeholder:text-[#A0A2AC] field-control transition-[border-color,box-shadow] duration-150 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-red-400/70 focus:border-red-400'
            : 'border-[#393B41] hover:border-white/35 focus:border-[#FF7135]',
          className
        )}
        {...props}
      />

      {hint && !error && (
        <p id={hintId} className="text-xs text-[#A0A2AC]">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-300">
          {error}
        </p>
      )}
    </div>
  );
});

export default FormInput;
