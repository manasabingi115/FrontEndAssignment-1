import React, { useState, useCallback } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';

interface FileDropZoneProps {
  onFileSelect: (files: File[]) => void;
}

const FileDropZone: React.FC<FileDropZoneProps> = ({ onFileSelect }) => {
  const [isDragOver, setIsDragOver] = useState(false);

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
    onFileSelect(files);
  }, [onFileSelect]);

  return (
    <Paper
      variant="outlined"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      sx={{
        p: 4,
        textAlign: 'center',
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: isDragOver ? 'primary.main' : 'grey.300',
        bgcolor: isDragOver ? 'action.hover' : 'transparent',
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'action.hover',
        },
      }}
    >
      <CloudUpload 
        sx={{ 
          fontSize: 48, 
          color: isDragOver ? 'primary.main' : 'text.secondary',
          mb: 2 
        }} 
      />
      <Typography variant="h6" gutterBottom>
        {isDragOver ? 'Drop files here' : 'Drag & drop images here'}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Support for JPG, JPEG, PNG files up to 5MB each
      </Typography>
    </Paper>
  );
};

export default FileDropZone;
