import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ChatEntryProps extends React.HTMLAttributes<HTMLLIElement> {
  /** The locale to use for the timestamp. */
  locale: string;
  /** The timestamp of the message. */
  timestamp: number;
  /** The message to display. */
  message: string;
  /** The origin of the message. */
  messageOrigin: 'local' | 'remote';
  /** The sender's name. */
  name?: string;
  /** Whether the message has been edited. */
  hasBeenEdited?: boolean;
}

export const ChatEntry = ({
  name,
  locale,
  timestamp,
  message,
  messageOrigin,
  hasBeenEdited = false,
  className,
  ...props
}: ChatEntryProps) => {
  const time = new Date(timestamp);
  const title = time.toLocaleTimeString(locale, { timeStyle: 'full' });
  
  // Determine if this is Shopping Assistant or Customer
  const isPlayer = messageOrigin === 'local';
  const displayName = isPlayer ? '👤 You' : '🛍️ Shopping Assistant';

  return (
    <li
      title={title}
      data-lk-message-origin={messageOrigin}
      className={cn('group flex w-full flex-col gap-2 mb-4', className)}
      {...props}
    >
      <div className={cn('flex flex-col gap-2', isPlayer ? 'items-end' : 'items-start')}>
        <header className="flex items-center gap-2 text-sm font-semibold px-1">
          <span className={cn(
            'flex items-center gap-1.5',
            isPlayer ? 'text-slate-600 dark:text-slate-400' : 'text-blue-600 dark:text-blue-400'
          )}>
            {displayName}
          </span>
          <span className="font-mono text-xs text-muted-foreground opacity-0 transition-opacity ease-linear group-hover:opacity-100">
            {hasBeenEdited && '*'}
            {time.toLocaleTimeString(locale, { timeStyle: 'short' })}
          </span>
        </header>
        <div
          className={cn(
            'rounded-2xl px-5 py-3.5 max-w-[85%] shadow-md border',
            isPlayer 
              ? 'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600' 
              : 'bg-blue-600 text-white border-blue-700 dark:bg-blue-700 dark:border-blue-800'
          )}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap">{message}</p>
        </div>
      </div>
    </li>
  );
};
