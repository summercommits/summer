import { Sprout } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="border border-subtle-border bg-surface-container-low rounded-lg py-16 px-6 text-center max-w-lg mx-auto my-8">
      <div className="w-12 h-12 rounded-full bg-jute-subtle text-secondary flex items-center justify-center mx-auto mb-4">
        <Sprout className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl text-primary mb-2">{title}</h3>
      <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
