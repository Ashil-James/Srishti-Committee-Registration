import { SearchX } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'No matching committees found',
  description = 'Try clearing your search query or adjusting the category and recruitment status filters.',
  actionLabel = 'Reset All Filters',
  onAction,
}) {
  return (
    <div className="surface-card mx-auto flex max-w-xl flex-col items-center rounded-md px-6 py-12 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-[#303136] bg-[#26272B] text-[#FF7135]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-[#F6F6F4]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#B9BAC1]">
        {description}
      </p>
      {onAction && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onAction}
          className="mt-6"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
