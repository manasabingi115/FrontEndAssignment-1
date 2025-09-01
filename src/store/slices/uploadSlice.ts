import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'paused' | 'completed' | 'error';
  error?: string;
}

interface UploadState {
  files: UploadFile[];
  uploadedImages: string[];
}

const initialState: UploadState = {
  files: [],
  uploadedImages: [],
};

const uploadSlice = createSlice({
  name: 'upload',
  initialState,
  reducers: {
    addFiles: (state, action: PayloadAction<File[]>) => {
      const newFiles = action.payload.map(file => ({
        id: `${file.name}-${Date.now()}`,
        file,
        progress: 0,
        status: 'pending' as const,
      }));
      state.files.push(...newFiles);
    },
    updateFileProgress: (state, action: PayloadAction<{ id: string; progress: number }>) => {
      const file = state.files.find(f => f.id === action.payload.id);
      if (file) {
        file.progress = action.payload.progress;
      }
    },
    updateFileStatus: (state, action: PayloadAction<{ id: string; status: UploadFile['status']; error?: string }>) => {
      const file = state.files.find(f => f.id === action.payload.id);
      if (file) {
        file.status = action.payload.status;
        file.error = action.payload.error;
      }
    },
    removeFile: (state, action: PayloadAction<string>) => {
      state.files = state.files.filter(f => f.id !== action.payload);
    },
    addUploadedImage: (state, action: PayloadAction<string>) => {
      state.uploadedImages.push(action.payload);
    },
    clearFiles: (state) => {
      state.files = [];
    },
  },
});

export const {
  addFiles,
  updateFileProgress,
  updateFileStatus,
  removeFile,
  addUploadedImage,
  clearFiles,
} = uploadSlice.actions;

export default uploadSlice.reducer;
