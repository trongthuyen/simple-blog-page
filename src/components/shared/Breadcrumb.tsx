import { Link } from 'react-router-dom';
import { House } from 'lucide-react';
import React from 'react';
import { cn } from '@/utils/helper';

interface BreadcrumbProps {
  elements?: { label: string; href?: string }[];
  className?: string;
}

const Breadcrumb = ({ elements = [], className }: BreadcrumbProps) => {
  if (!elements.length) {
    return null;
  }

  return (
    <div className={cn('space-x-2 text-xs line-clamp-1', className)}>
      <Link to={'/'} className='text-link'>
        <House size={16} className='inline-block -mt-1' />
      </Link>
      {elements.map((el, idx) => (
        <React.Fragment key={el.label + idx}>
          <span>•</span>
          {el.href && idx < elements.length - 1 ? (
            <Link to={el.href} className='text-link'>
              {el.label}
            </Link>
          ) : (
            <span>{el.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
