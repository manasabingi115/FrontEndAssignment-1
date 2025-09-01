import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import uploadReducer from './slices/uploadSlice';
import imagesReducer from './slices/imagesSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    upload: uploadReducer,
    images: imagesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
