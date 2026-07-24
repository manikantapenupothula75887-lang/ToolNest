import { Tool } from '../types';

export const tools: Tool[] = [
  { id: 'merge-pdf', name: 'Merge PDF', description: 'Combine multiple PDFs into one unified document.', category: 'PDF', path: '/pdf-tools/merge-pdf', icon: 'FilePlus' },
  { id: 'split-pdf', name: 'Split PDF', description: 'Separate one page or a whole set for easy conversion into independent PDF files.', category: 'PDF', path: '/pdf-tools/split-pdf', icon: 'Scissors' },
  { id: 'compress-pdf', name: 'Compress PDF', description: 'Reduce file size while optimizing for maximal PDF quality.', category: 'PDF', path: '/pdf-tools/compress-pdf', icon: 'Minimize' },
  { id: 'png-to-jpg', name: 'PNG to JPG', description: 'Transform PNG images into JPG format with ease.', category: 'Image', path: '/image-tools/png-to-jpg', icon: 'Image' },
  { id: 'compress-image', name: 'Compress Image', description: 'Reduce image file size without losing quality.', category: 'Image', path: '/image-tools/compress-image', icon: 'Minimize2' },
  { id: 'resize-image', name: 'Resize Image', description: 'Change image dimensions securely and easily.', category: 'Image', path: '/image-tools/resize-image', icon: 'Maximize' },
];
