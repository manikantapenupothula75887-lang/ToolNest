import React, { useCallback } from 'react';
import { useDropzone, DropzoneOptions } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from './Button';

interface UploadBoxProps extends Omit<DropzoneOptions, 'onDrop'> {
  onFileSelect: (files: File[]) => void;
  acceptStr?: string;
  title?: string;
  description?: string;
  className?: string;
}

export const UploadBox: React.FC<UploadBoxProps> = ({
  onFileSelect,
  acceptStr,
  title = "Select files to process",
  description = "or drag and drop them here",
  className,
  ...dropzoneProps
}) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
    ...(dropzoneProps as any)
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-12 text-center transition-all duration-200 ease-in-out",
        isDragActive 
          ? "border-blue-500 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-900/20" 
          : "border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900/50",
        className
      )}
    >
      <input {...getInputProps()} />
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
        <UploadCloud className="h-10 w-10" />
      </div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mb-8 text-slate-500 dark:text-slate-400">{description}</p>
      
      <Button variant="primary" size="lg" onClick={open}>
        Select Files
      </Button>
      
      {acceptStr && (
        <p className="mt-4 text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Supported formats: {acceptStr}
        </p>
      )}
    </div>
  );
};
