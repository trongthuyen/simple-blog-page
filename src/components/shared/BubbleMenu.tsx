import { cn } from '@/utils/helper';
import { ReactNode } from 'react';

export interface BubbleMenuItem {
  icon: ReactNode;
  onClick: <T = unknown>(...arg: T[]) => void;
  className?: string;
  tooltip?: string;
}

interface BubbleMenuProps {
  items: BubbleMenuItem[];
  className?: string;
}

const BubbleMenu = ({ items, className }: BubbleMenuProps) => {
  return (
    <ul
      className={cn(
        'fixed bottom-0 right-0 px-2 md:px-4 space-y-2 z-999',
        className,
      )}
    >
      {items.map((item, idx) => (
        <li
          key={`bubble-menu-${idx}`}
          onClick={item.onClick}
          className={cn(
            'grid place-content-center place-items-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-primary bg-accent transition-colors cursor-pointer',
            item.className || '',
          )}
          title={item.tooltip}
        >
          {item.icon}
        </li>
      ))}
    </ul>
  );
};

export default BubbleMenu;
