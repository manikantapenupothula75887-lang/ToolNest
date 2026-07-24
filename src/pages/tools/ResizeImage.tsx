import React, { useState, useRef } from 'react';
import { UploadBox } from '../../components/ui/UploadBox';
import { Button } from '../../components/ui/Button';
import { Image as ImageIcon, Trash2, Download, CheckCircle, Settings } from 'lucide-react';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

interface ProcessedImage {
  original: File;
  converted: Blob;
  newName: string;
}

export const ResizeImage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [processedFiles, setProcessedFiles] = useState<ProcessedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [width, setWidth] = useState<number | ''>('');
  const [height, setHeight] = useState<number | ''>('');
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);

  const handleFiles = (selectedFiles: File[]) => {
    setError(null);
    const validFiles = selectedFiles.filter(f => f.type.startsWith('image/'));
    if (validFiles.length !== selectedFiles.length) {
      setError('Some files were rejected. Please upload only image files.');
    }
    setFiles(prev => [...prev, ...validFiles]);
    setProcessedFiles([]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setProcessedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const resizeImages = async () => {
    if (files.length === 0) return;
    if (!width && !height) {
      setError('Please specify at least a width or height.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProcessedFiles([]);

    try {
      const results: ProcessedImage[] = [];

      for (const file of files) {
        const bitmap = await createImageBitmap(file);
        
        let targetWidth = width ? Number(width) : bitmap.width;
        let targetHeight = height ? Number(height) : bitmap.height;

        if (maintainAspectRatio) {
          if (width && !height) {
            targetHeight = (bitmap.height / bitmap.width) * targetWidth;
          } else if (height && !width) {
            targetWidth = (bitmap.width / bitmap.height) * targetHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) throw new Error('Could not get canvas context');
        
        ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

        const mimeType = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';

        const blob = await new Promise<Blob | null>((resolve) => {
          canvas.toBlob(resolve, mimeType, 0.9);
        });

        if (!blob) throw new Error('Blob creation failed');

        const ext = mimeType === 'image/jpeg' ? '.jpg' : '.png';
        const newName = file.name.replace(/\.[^/.]+$/, "") + `-resized${ext}`;

        results.push({
          original: file,
          converted: blob,
          newName
        });
      }

      setProcessedFiles(results);
    } catch (err) {
      console.error(err);
      setError('An error occurred while resizing the images.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAll = async () => {
    if (processedFiles.length === 0) return;

    if (processedFiles.length === 1) {
      const file = processedFiles[0];
      saveAs(file.converted, file.newName);
    } else {
      const zip = new JSZip();
      processedFiles.forEach((file) => {
        zip.file(file.newName, file.converted);
      });
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'resized-images.zip');
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Resize Image</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Change the dimensions of your images quickly and securely in the browser.
        </p>
      </div>

      <UploadBox
        onFileSelect={handleFiles}
        accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] }}
        acceptStr="JPG, PNG, WEBP"
        multiple={true}
        className="mb-8"
      />

      {error && (
        <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900/50">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 mb-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Resize Options
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Width (px)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value ? Number(e.target.value) : '')}
                placeholder="Auto"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Height (px)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')}
                placeholder="Auto"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              id="maintainRatio"
              checked={maintainAspectRatio}
              onChange={(e) => setMaintainAspectRatio(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800"
            />
            <label htmlFor="maintainRatio" className="text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
              Maintain aspect ratio (leave one field blank for auto-calculation)
            </label>
          </div>
        </div>
      )}

      {files.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Selected Files ({files.length})</h3>
            {processedFiles.length > 0 && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                <CheckCircle className="h-4 w-4" /> Resize Complete
              </span>
            )}
          </div>
          
          <div className="space-y-3 mb-6">
            {files.map((file, index) => {
              const processed = processedFiles[index];
              
              return (
                <div key={`${file.name}-${index}`} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
                  <div className="flex items-center gap-4 overflow-hidden flex-1">
                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30 dark:text-blue-400">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <div className="truncate flex-1">
                      <p className="font-medium text-slate-900 dark:text-white truncate">
                        {processed ? processed.newName : file.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatSize(file.size)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => removeFile(index)} className="p-2 text-slate-400 hover:text-red-600">
                      <Trash2 />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => { setFiles([]); setProcessedFiles([]); }}>
              Clear All
            </Button>
            {processedFiles.length === 0 ? (
              <Button variant="primary" onClick={resizeImages} isLoading={isProcessing}>
                Resize Images
              </Button>
            ) : (
              <Button variant="primary" onClick={downloadAll}>
                <Download className="mr-2 h-5 w-5" />
                Download {files.length > 1 ? 'ZIP' : 'All'}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
