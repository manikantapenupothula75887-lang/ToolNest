import React, { useState } from 'react';
import { UploadBox } from '../../components/ui/UploadBox';
import { Button } from '../../components/ui/Button';
import { File, Trash2, Download, CheckCircle } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

interface ProcessedPdf {
  original: File;
  splitFiles: { name: string, blob: Blob }[];
}

export const SplitPdf = () => {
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

  const splitPdf = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = pdfDoc.getPageCount();
      
      const splitFiles: { name: string, blob: Blob }[] = [];

      for (let i = 0; i < pageCount; i++) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
        newPdf.addPage(copiedPage);
        
        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        splitFiles.push({
          name: `${file.name.replace('.pdf', '')}-page-${i + 1}.pdf`,
          blob
        });
      }

      setProcessedPdf({
        original: file,
        splitFiles
      });
    } catch (err) {
      console.error(err);
      setError('An error occurred while splitting the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadAll = async () => {
    if (!processedPdf) return;

    if (processedPdf.splitFiles.length === 1) {
      const single = processedPdf.splitFiles[0];
      saveAs(single.blob, single.name);
    } else {
      const zip = new JSZip();
      processedPdf.splitFiles.forEach((f) => {
        zip.file(f.name, f.blob);
      });
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, `${processedPdf.original.name.replace('.pdf', '')}-split.zip`);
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
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Split PDF</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Extract all pages from your PDF into separate documents.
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
                <CheckCircle className="h-4 w-4" /> Split Complete ({processedPdf.splitFiles.length} pages)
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
              <Button variant="primary" onClick={splitPdf} isLoading={isProcessing}>
                Split PDF
              </Button>
            ) : (
              <Button variant="primary" onClick={downloadAll}>
                <Download className="mr-2 h-5 w-5" />
                Download ZIP
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
