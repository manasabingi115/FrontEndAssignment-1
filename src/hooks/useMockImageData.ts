import { useCallback } from 'react';
import { ImageData } from '../store/slices/imagesSlice';

export const useMockImageData = () => {
  const fetchMockImages = useCallback(async (): Promise<ImageData[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate mock image data (50 images for testing)
    const mockImages: ImageData[] = Array.from({ length: 50 }, (_, index) => ({
      id: `image-${index + 1}`,
      url: `https://picsum.photos/800/600?random=${index + 1}`,
      thumbnail: `https://picsum.photos/150/150?random=${index + 1}`,
      alt: `Beautiful landscape image ${index + 1}`,
      title: `Image ${index + 1}`,
    }));
    
    return mockImages;
  }, []);

  return {
    fetchMockImages,
  };
};
