export type ToolCategory = 'PDF' | 'Image';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  path: string;
  icon: string;
}
