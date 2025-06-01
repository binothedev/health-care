import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  description, 
  actions 
}) => {
  return (
    <div className="mb-6 sm:mb-8 pb-4 border-b border-neutral-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">{title}</h1>
          {description && <p className="mt-2 text-sm text-neutral-600">{description}</p>}
        </div>
        
        {actions && (
          <div className="mt-4 sm:mt-0 flex-shrink-0 flex">{actions}</div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;