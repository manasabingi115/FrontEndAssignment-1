import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setImages, setLoading, setError } from '../store/slices/imagesSlice';
import ImageViewer from '../components/Carousel/ImageViewer';
import ThumbnailStrip from '../components/Carousel/ThumbnailStrip';
import { useMockImageData } from '../hooks/useMockImageData';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';

const CarouselScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { images, currentImageIndex, loading, error } = useAppSelector((state) => state.images);
  const { fetchMockImages } = useMockImageData();
  
  // Enable keyboard navigation
  useKeyboardNavigation();

  useEffect(() => {
    const loadImages = async () => {
      dispatch(setLoading(true));
      try {
        const mockImages = await fetchMockImages();
        dispatch(setImages(mockImages));
      } catch (err) {
        dispatch(setError('Failed to load images'));
      } finally {
        dispatch(setLoading(false));
      }
    };

    if (images.length === 0) {
      loadImages();
    }
  }, [dispatch, images.length, fetchMockImages]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ ml: 2 }}>
          Loading images...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 3 }}>
        {error}
      </Alert>
    );
  }

  if (images.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" gutterBottom>
          No images available
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Upload some images first to view them in the carousel
        </Typography>
      </Box>
    );
  }

  const currentImage = images[currentImageIndex];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Image Gallery
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Use arrow keys (← →) or Enter to navigate • {images.length} images total
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <ImageViewer image={currentImage} />
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Thumbnails ({currentImageIndex + 1} of {images.length})
        </Typography>
        <ThumbnailStrip />
      </Paper>
    </Box>
  );
};

export default CarouselScreen;
