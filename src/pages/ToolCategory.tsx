import React from 'react';
import { tools } from '../data/tools';
import { ToolCard } from '../components/ui/ToolCard';

export const ToolCategory = ({ category, title, description }: { category: 'PDF' | 'Image', title: string, description: string }) => {
  const categoryTools = tools.filter(tool => tool.category === category);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">{title}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {categoryTools.map(tool => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
};
