import React, { useCallback, useState } from 'react';
import Papa from 'papaparse';
import { UploadCloud, X } from 'lucide-react';

const FileUpload = ({ onDataLoaded, onClose }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);

  const processFile = (file) => {
    setError(null);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          // Validate required headers roughly
          const firstRow = results.data[0];
          if (!firstRow.hasOwnProperty('message_text') || !firstRow.hasOwnProperty('threat_type')) {
             setError("CSV must contain 'message_text' and 'threat_type' columns.");
             return;
          }
          onDataLoaded(results.data);
          onClose();
        } else {
          setError("File appears to be empty or invalid.");
        }
      },
      error: (err) => {
        setError(`Error parsing file: ${err.message}`);
      }
    });
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type === "text/csv" || file.name.endsWith('.csv')) {
         processFile(file);
      } else {
         setError("Please upload a valid CSV file.");
      }
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
        processFile(e.target.files[0]);
    }
  };

  return (
    <div className="file-upload-overlay">
      <div className="file-upload-modal">
        <button 
           onClick={onClose} 
           style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--text-secondary)' }}
        >
            <X size={24} />
        </button>
        <h2 style={{ color: 'var(--neon-green)', marginBottom: '16px' }}>Upload Dataset</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Upload a CSV file containing message data to analyze threats. Required columns: `message_text`, `threat_type`.
        </p>
        
        <div 
          className={`dropzone ${isDragging ? 'active' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => document.getElementById('csvUploadInput').click()}
        >
          <UploadCloud size={48} color={isDragging ? 'var(--neon-green)' : 'var(--text-muted)'} style={{ margin: '0 0 16px 0' }}/>
          <h3 style={{ fontSize: '18px' }}>Click or Drag & Drop CSV here</h3>
          <p>Maximum file size 5MB</p>
          <input 
            type="file" 
            id="csvUploadInput" 
            accept=".csv" 
            style={{ display: 'none' }} 
            onChange={handleFileChange}
          />
        </div>

        {error && (
            <div style={{ color: 'var(--danger-red)', background: 'var(--danger-red-dim)', padding: '12px', borderRadius: '6px', fontSize: '14px', marginTop: '16px' }}>
                {error}
            </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
