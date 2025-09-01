import { useCallback } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { updateFileStatus, updateFileProgress, addUploadedImage } from '../store/slices/uploadSlice';

export const useUploadSimulation = () => {
  const dispatch = useAppDispatch();

  const simulateUpload = useCallback(async (fileId: string) => {
    dispatch(updateFileStatus({ id: fileId, status: 'uploading' }));
    
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      dispatch(updateFileProgress({ id: fileId, progress }));
      
      // Simple check for paused status - in a real app this would be more sophisticated
      if (progress < 100) {
        // Continue uploading
      }
    }
    
    // Simulate random success/failure (90% success rate)
    const isSuccess = Math.random() > 0.1;
    
    if (isSuccess) {
      dispatch(updateFileStatus({ id: fileId, status: 'completed' }));
      // Generate a mock image URL
      const mockImageUrl = `https://picsum.photos/800/600?random=${Date.now()}`;
      dispatch(addUploadedImage(mockImageUrl));
    } else {
      dispatch(updateFileStatus({ 
        id: fileId, 
        status: 'error', 
        error: 'Upload failed. Please try again.' 
      }));
    }
  }, [dispatch]);

  const startUpload = useCallback((fileId: string) => {
    simulateUpload(fileId);
  }, [simulateUpload]);

  const pauseUpload = useCallback((fileId: string) => {
    dispatch(updateFileStatus({ id: fileId, status: 'paused' }));
  }, [dispatch]);

  const retryUpload = useCallback((fileId: string) => {
    dispatch(updateFileProgress({ id: fileId, progress: 0 }));
    simulateUpload(fileId);
  }, [dispatch, simulateUpload]);

  return {
    startUpload,
    pauseUpload,
    retryUpload,
  };
};
