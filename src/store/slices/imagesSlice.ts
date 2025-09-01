import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ImageData {
  id: string;
  url: string;
  thumbnail: string;
  alt: string;
  title?: string;
}

interface ImagesState {
  images: ImageData[];
  currentImageIndex: number;
  loading: boolean;
  error: string | null;
}

const initialState: ImagesState = {
  images: [],
  currentImageIndex: 0,
  loading: false,
  error: null,
};

const imagesSlice = createSlice({
  name: 'images',
  initialState,
  reducers: {
    setImages: (state, action: PayloadAction<ImageData[]>) => {
      state.images = action.payload;
      state.currentImageIndex = 0;
    },
    setCurrentImageIndex: (state, action: PayloadAction<number>) => {
      if (action.payload >= 0 && action.payload < state.images.length) {
        state.currentImageIndex = action.payload;
      }
    },
    nextImage: (state) => {
      if (state.currentImageIndex < state.images.length - 1) {
        state.currentImageIndex += 1;
      }
    },
    previousImage: (state) => {
      if (state.currentImageIndex > 0) {
        state.currentImageIndex -= 1;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setImages,
  setCurrentImageIndex,
  nextImage,
  previousImage,
  setLoading,
  setError,
} = imagesSlice.actions;

export default imagesSlice.reducer;
