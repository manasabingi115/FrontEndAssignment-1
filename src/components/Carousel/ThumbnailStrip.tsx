import React, { useRef, useEffect } from 'react';
import {
  Box,
  IconButton,
  Card,
  CardMedia,
} from '@mui/material';
import {
  ArrowBackIos,
  ArrowForwardIos,
} from '@mui/icons-material';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { setCurrentImageIndex } from '../../store/slices/imagesSlice';

const ThumbnailStrip: React.FC = () => {
  const dispatch = useAppDispatch();
  const { images, currentImageIndex } = useAppSelector((state) => state.images);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to keep active thumbnail centered
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeThumb = scrollContainerRef.current.querySelector(`[data-index="${currentImageIndex}"]`) as HTMLElement;
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [currentImageIndex]);

  const handleThumbnailClick = (index: number) => {
    dispatch(setCurrentImageIndex(index));
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  // Calculate visible range (show 7 thumbnails at a time)
  const visibleStart = Math.max(0, currentImageIndex - 3);
  const visibleEnd = Math.min(images.length, visibleStart + 7);
  const visibleImages = images.slice(visibleStart, visibleEnd);

  return (
    <Box sx={{ position: 'relative' }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <IconButton
          onClick={scrollLeft}
          size="small"
          disabled={visibleStart === 0}
          sx={{ 
            mr: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { bgcolor: 'action.hover' }
          }}
        >
          <ArrowBackIos fontSize="small" />
        </IconButton>

        <Box
          ref={scrollContainerRef}
          sx={{
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            flex: 1,
            py: 1,
            '&::-webkit-scrollbar': {
              height: 4,
            },
            '&::-webkit-scrollbar-track': {
              bgcolor: 'grey.100',
            },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: 'grey.400',
              borderRadius: 2,
            },
          }}
        >
          {visibleImages.map((image, index) => {
            const actualIndex = visibleStart + index;
            const isActive = actualIndex === currentImageIndex;
            
            return (
              <Card
                key={image.id}
                data-index={actualIndex}
                onClick={() => handleThumbnailClick(actualIndex)}
                sx={{
                  minWidth: 80,
                  height: 80,
                  cursor: 'pointer',
                  border: isActive ? 2 : 1,
                  borderColor: isActive ? 'primary.main' : 'grey.300',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'scale(1.05)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  sx={{
                    width: 80,
                    height: 80,
                    objectFit: 'cover',
                  }}
                  image={image.thumbnail}
                  alt={image.alt}
                  loading="lazy"
                />
              </Card>
            );
          })}
        </Box>

        <IconButton
          onClick={scrollRight}
          size="small"
          disabled={visibleEnd >= images.length}
          sx={{ 
            ml: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { bgcolor: 'action.hover' }
          }}
        >
          <ArrowForwardIos fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default ThumbnailStrip;
