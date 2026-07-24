import React from 'react';
import { Link } from 'react-router-dom';
import { Tool } from '../../types';
import * as Icons from 'lucide-react';
import { cn } from '../../utils/cn';

interface ToolCardProps {
  tool: Tool;
  className?: string;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, className }) => {
  // @ts-ignore
  const Icon = Icons[tool.icon] || Icons.Wrench;

  const getIconColor = (id: string) => {
    if (id.includes('merge')) return 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 group-hover:bg-red-600 group-hover:text-white dark:group-hover:bg-red-600 dark:group-hover:text-white';
    if (id.includes('split')) return 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white dark:group-hover:bg-purple-600 dark:group-hover:text-white';
    if (id.includes('compress-pdf')) return 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 group-hover:bg-orange-600 group-hover:text-white dark:group-hover:bg-orange-600 dark:group-hover:text-white';
    if (id.includes('png-to-jpg')) return 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400 group-hover:bg-green-600 group-hover:text-white dark:group-hover:bg-green-600 dark:group-hover:text-white';
    return 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-600 dark:group-hover:text-white';
  };

  const getShadowColor = (id: string) => {
    if (id.includes('merge')) return 'hover:shadow-red-100 dark:hover:shadow-red-900/20';
    if (id.includes('split')) return 'hover:shadow-purple-100 dark:hover:shadow-purple-900/20';
    if (id.includes('compress-pdf')) return 'hover:shadow-orange-100 dark:hover:shadow-orange-900/20';
    if (id.includes('png-to-jpg')) return 'hover:shadow-green-100 dark:hover:shadow-green-900/20';
    return 'hover:shadow-blue-100 dark:hover:shadow-blue-900/20';
  };

  return (
    <Link
      to={tool.path}
      className={cn(
        "group flex flex-col rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl cursor-pointer dark:border-slate-800 dark:bg-slate-900",
        getShadowColor(tool.id),
        className
      )}
    >
      <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-110", getIconColor(tool.id))}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-1 font-bold text-slate-800 dark:text-white">{tool.name}</h3>
      <p className="flex-1 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">{tool.description}</p>
    </Link>
  );
};
