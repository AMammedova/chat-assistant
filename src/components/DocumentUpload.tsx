'use client';

import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, X } from 'lucide-react';

interface DocumentUploadProps {
  onFileUpload: (file: File) => void;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ onFileUpload }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const file = files[0];
    
    if (file && isValidFileType(file)) {
      setSelectedFile(file);
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && isValidFileType(file)) {
      setSelectedFile(file);
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const isValidFileType = (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];
    return validTypes.includes(file.type);
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        className={`
          relative p-12 border-2 border-dashed rounded-3xl transition-all duration-300
          ${isDragOver 
            ? 'border-blue-400 bg-blue-400/10 scale-105' 
            : 'border-gray-600 bg-white/5 hover:border-gray-500 hover:bg-white/10'
          }
          backdrop-blur-lg
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Upload Icon Animation */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="mx-auto mb-6 p-6 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full w-fit"
            animate={{ 
              scale: isDragOver ? [1, 1.1, 1] : 1,
              rotate: isDragOver ? [0, 10, -10, 0] : 0
            }}
            transition={{ duration: 0.5 }}
          >
            <Upload className="w-12 h-12 text-blue-400" />
          </motion.div>

          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Upload Your Document
          </h3>
          
          <p className="text-gray-300 mb-6">
            Drag & drop your file here, or click to browse
          </p>

          {/* File Type Indicators */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {['PDF', 'DOC', 'DOCX', 'TXT', 'CSV', 'XLS', 'XLSX'].map((type) => (
              <motion.span
                key={type}
                className="px-3 py-1 bg-gray-700/50 rounded-full text-sm text-gray-300"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.2)' }}
              >
                {type}
              </motion.span>
            ))}
          </div>

          {/* Upload Button */}
          <motion.label
            htmlFor="file-upload"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold cursor-pointer hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FileText className="w-5 h-5" />
            Choose File
          </motion.label>
          
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileSelect}
            accept=".pdf,.doc,.docx,.txt,.csv,.xls,.xlsx"
          />
        </motion.div>

        {/* Drag Overlay */}
        {isDragOver && (
          <motion.div
            className="absolute inset-0 bg-blue-500/10 rounded-3xl flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center">
              <Upload className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <p className="text-xl font-semibold text-blue-400">Drop your file here</p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Selected File Preview */}
      {selectedFile && (
        <motion.div
          className="mt-6 p-4 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">{selectedFile.name}</p>
                <p className="text-sm text-gray-400">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <motion.button
              onClick={removeFile}
              className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5 text-gray-400 hover:text-red-400" />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Upload Guidelines */}
      <motion.div
        className="mt-8 text-center text-sm text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <p>Maximum file size: 10MB • Supported formats: PDF, Word, Excel, Text, CSV</p>
      </motion.div>
    </div>
  );
};

export default DocumentUpload;
