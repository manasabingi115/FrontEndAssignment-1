import { useEffect } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import { nextImage, previousImage } from '../store/slices/imagesSlice';

export const useKeyboardNavigation = () => {
  const dispatch = useAppDispatch();
  const { images } = useAppSelector((state) => state.images);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (images.length === 0) return;

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          dispatch(previousImage());
          break;
        case 'ArrowRight':
          event.preventDefault();
          dispatch(nextImage());
          break;
        case 'Enter':
          event.preventDefault();
          dispatch(nextImage());
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dispatch, images.length]);
};
