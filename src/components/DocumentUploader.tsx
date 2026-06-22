"use client";
import { useState } from 'react';
import styles from './DocumentUploader.module.css';

export default function DocumentUploader() {
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadClick = async () => {
    setIsUploading(true);
    
    try {
      // Simulate selecting a file and uploading it via FormData
      const formData = new FormData();
      formData.append('file', new File(['dummy content'], 'Annual_Report_2025.pdf', { type: 'application/pdf' }));
      
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      
      if (!res.ok) {
        throw new Error(`Upload failed with status: ${res.status}`);
      }
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={styles.uploaderWrapper}>
      <button 
        className={`${styles.uploadBtn} ${isUploading ? styles.uploading : ''}`} 
        onClick={handleUploadClick}
        title="Upload Document"
        disabled={isUploading}
      >
        {isUploading ? (
          <div className={styles.spinner}></div>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        )}
      </button>
    </div>
  );
}
