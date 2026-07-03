import { cn } from '@/lib/utils';

export function AppModal() {
  return (
    <div className={cn('bg-zinc-50', 'rounded-lg', 'shadow-lg', 'p-4', 'max-w-[400px]')}>
      <h2 className={cn('text-lg', 'font-bold', 'mb-4')}>Modal Title</h2>
      <p className={cn('text-zinc-600', 'mb-4')}>Modal content</p>
      <button
        className={cn(
          'bg-zinc-900',
          'text-white',
          'hover:bg-zinc-700',
          'px-4',
          'py-2',
          'rounded-lg',
          'flex',
          'items-center',
          'justify-center'
        )}
      >
        OK
      </button>
    </div>
  );
}