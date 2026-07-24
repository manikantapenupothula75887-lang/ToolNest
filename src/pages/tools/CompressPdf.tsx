import React, { useState } from 'react';
import { UploadBox } from '../../components/ui/UploadBox';
import { Button } from '../../components/ui/Button';
import { File, Trash2, Download, CheckCircle } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

interface ProcessedPdf {
  original: File;
  compressed: Blob;
  originalSize: number;
  compressedSize: number;
}

export const CompressPdf = () => {
  const [file, setFile] = useState<File | null>(null);
  const [processedPdf, setProcessedPdf] = useState<ProcessedPdf | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = (selectedFiles: File[]) => {
    setError(null);
    const validFiles = selectedFiles.filter(f => f.type === 'application/pdf');
    if (validFiles.length === 0) {
      setError('Please upload a PDF file.');
      return;
    }
    setFile(validFiles[0]);
    setProcessedPdf(null);
  };

  const removeFile = () => {
    setFile(null);
    setProcessedPdf(null);
  };

  const compressPdf = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      // Load the PDF without preserving object streams to potentially reduce size
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      // Save with object streams enabled to compress structure
      const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
      let blob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      // If the compression didn't help (or made it larger), just use the original file
      // Client-side structural compression has limitations for already-optimized PDFs.
      if (blob.size >= file.size) {
        blob = file;
      }
      
      setProcessedPdf({
        original: file,
        compressed: blob,
        originalSize: file.size,
        compressedSize: blob.size,
      });
    } catch (err) {
      console.error(err);
      setError('An error occurred while compressing the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = () => {
    if (!processedPdf) return;
    saveAs(processedPdf.compressed, `compressed-${processedPdf.original.name}`);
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
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Compress PDF</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Optimize PDF file size structurally. (Note: Client-side compression is limited and may not reduce size for all files).
        </p>
      </div>

      {!file && (
        <UploadBox
          onFileSelect={handleFiles}
          accept={{ 'application/pdf': ['.pdf'] }}
          acceptStr="PDF"
          multiple={false}
          className="mb-8"
        />
      )}

      {error && (
        <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900/50">
          {error}
        </div>
      )}

      {file && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Selected File</h3>
            {processedPdf && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                <CheckCircle className="h-4 w-4" /> Processing Complete
              </span>
            )}
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-center gap-4 overflow-hidden flex-1">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30 dark:text-blue-400">
                  <File className="h-5 w-5" />
                </div>
                <div className="truncate flex-1">
                  <p className="font-medium text-slate-900 dark:text-white truncate">{file.name}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{formatSize(file.size)}</span>
                    {processedPdf && (
                      <>
                        <span>→</span>
                        <span className="text-emerald-600 font-medium dark:text-emerald-400">{formatSize(processedPdf.compressedSize)}</span>
                        {processedPdf.originalSize > processedPdf.compressedSize ? (
                          <span className="text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-md dark:bg-emerald-900/40 dark:text-emerald-300">
                            -{((processedPdf.originalSize - processedPdf.compressedSize) / processedPdf.originalSize * 100).toFixed(0)}%
                          </span>
                        ) : (
                          <span className="text-slate-500 bg-slate-200 px-1.5 py-0.5 rounded-md dark:bg-slate-700 dark:text-slate-300">
                            No reduction
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={removeFile} className="p-2 text-slate-400 hover:text-red-600">
                  <Trash2 />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={removeFile}>
              Clear
            </Button>
            {!processedPdf ? (
              <Button variant="primary" onClick={compressPdf} isLoading={isProcessing}>
                Optimize PDF
              </Button>
            ) : (
              <Button variant="primary" onClick={downloadFile}>
                <Download className="mr-2 h-5 w-5" />
                Download
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
