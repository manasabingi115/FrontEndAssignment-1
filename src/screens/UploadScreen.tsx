import React, { useCallback } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Alert,
} from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { addFiles } from '../store/slices/uploadSlice';
import FileDropZone from '../components/Upload/FileDropZone';
import FileList from '../components/Upload/FileList';
import UploadedImagesList from '../components/Upload/UploadedImagesList';

const UploadScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { files, uploadedImages } = useAppSelector((state) => state.upload);

  const handleFileSelect = useCallback((selectedFiles: File[]) => {
    // Filter for image files and size limit
    const validFiles = selectedFiles.filter(file => {
      const isImage = file.type.startsWith('image/');
      const isValidFormat = ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type);
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      return isImage && isValidFormat && isValidSize;
    });

    if (validFiles.length > 0) {
      dispatch(addFiles(validFiles));
    }
  }, [dispatch]);

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    handleFileSelect(selectedFiles);
    // Reset input value to allow selecting the same files again
    event.target.value = '';
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Upload Images
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Select multiple images (JPG/JPEG/PNG, max 5MB each) to upload
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <FileDropZone onFileSelect={handleFileSelect} />
            
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Or click to browse files
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUpload />}
                sx={{ mb: 2 }}
              >
                Choose Files
                <input
                  type="file"
                  hidden
                  multiple
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={handleFileInputChange}
                />
              </Button>
            </Box>

            <Alert severity="info" sx={{ mt: 2 }}>
              Supported formats: JPG, JPEG, PNG • Maximum size: 5MB per file
            </Alert>
          </Paper>

          {files.length > 0 && (
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Upload Queue ({files.length} files)
              </Typography>
              <FileList />
            </Paper>
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          {uploadedImages.length > 0 && (
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Uploaded Images ({uploadedImages.length})
              </Typography>
              <UploadedImagesList />
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default UploadScreen;
