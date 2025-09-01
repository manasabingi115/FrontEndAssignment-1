import React from 'react';
import {
  Box,
  IconButton,
  Typography,
  Card,
  CardMedia,
} from '@mui/material';
import {
  ArrowBackIos,
  ArrowForwardIos,
} from '@mui/icons-material';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { nextImage, previousImage } from '../../store/slices/imagesSlice';
import { ImageData } from '../../store/slices/imagesSlice';

interface ImageViewerProps {
  image: ImageData;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ image }) => {
  const dispatch = useAppDispatch();
  const { images, currentImageIndex } = useAppSelector((state) => state.images);

  const handlePrevious = () => {
    dispatch(previousImage());
  };

  const handleNext = () => {
    dispatch(nextImage());
  };

  const canGoPrevious = currentImageIndex > 0;
  const canGoNext = currentImageIndex < images.length - 1;

  return (
    <Box sx={{ position: 'relative', textAlign: 'center' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <IconButton
          onClick={handlePrevious}
          disabled={!canGoPrevious}
          size="large"
          aria-label="previous image"
          sx={{ 
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { bgcolor: 'action.hover' }
          }}
        >
          <ArrowBackIos />
        </IconButton>

        <Box sx={{ flex: 1, mx: 2 }}>
          <Card sx={{ maxWidth: 800, mx: 'auto', position: 'relative' }}>
            <CardMedia
              component="img"
              sx={{
                width: '100%',
                height: 'auto',
                maxHeight: 600,
                objectFit: 'contain',
                bgcolor: 'background.default',
              }}
              image={image.url}
              alt={image.alt}
              loading="lazy"
            />
            
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'rgba(0,0,0,0.5)',
                borderRadius: 1,
                px: 1,
                py: 0.5,
              }}
            >
              <Typography variant="caption" color="white">
                {currentImageIndex + 1} / {images.length}
              </Typography>
            </Box>
          </Card>
        </Box>

        <IconButton
          onClick={handleNext}
          disabled={!canGoNext}
          size="large"
          aria-label="next image"
          sx={{ 
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { bgcolor: 'action.hover' }
          }}
        >
          <ArrowForwardIos />
        </IconButton>
      </Box>

      {image.title && (
        <Typography variant="h6" gutterBottom>
          {image.title}
        </Typography>
      )}
      
      <Typography variant="body2" color="text.secondary">
        Use ← → arrow keys to navigate
      </Typography>
    </Box>
  );
};

export default ImageViewer;
