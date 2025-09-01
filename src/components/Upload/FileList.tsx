import React from 'react';
import {
  List,
  ListItem,
  LinearProgress,
  Box,
  Typography,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Delete,
  PlayArrow,
  Pause,
  Refresh,
  CheckCircle,
  Error,
} from '@mui/icons-material';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { removeFile } from '../../store/slices/uploadSlice';
import { useUploadSimulation } from '../../hooks/useUploadSimulation';

const FileList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { files } = useAppSelector((state) => state.upload);
  const { startUpload, pauseUpload, retryUpload } = useUploadSimulation();

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (status: string): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' => {
    switch (status) {
      case 'completed': return 'success';
      case 'error': return 'error';
      case 'uploading': return 'primary';
      case 'paused': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle color="success" />;
      case 'error': return <Error color="error" />;
      case 'uploading': return <PlayArrow color="primary" />;
      case 'paused': return <Pause color="warning" />;
      default: return null;
    }
  };

  return (
    <List>
      {files.map((file) => (
        <ListItem key={file.id} divider>
          <Box sx={{ width: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" noWrap>
                  {file.file.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatFileSize(file.file.size)}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip
                  label={file.status}
                  color={getStatusColor(file.status)}
                  size="small"
                  icon={getStatusIcon(file.status) || undefined}
                />
                
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  {file.status === 'pending' && (
                    <IconButton
                      size="small"
                      onClick={() => startUpload(file.id)}
                      aria-label="start upload"
                    >
                      <PlayArrow />
                    </IconButton>
                  )}
                  
                  {file.status === 'uploading' && (
                    <IconButton
                      size="small"
                      onClick={() => pauseUpload(file.id)}
                      aria-label="pause upload"
                    >
                      <Pause />
                    </IconButton>
                  )}
                  
                  {file.status === 'paused' && (
                    <IconButton
                      size="small"
                      onClick={() => startUpload(file.id)}
                      aria-label="resume upload"
                    >
                      <PlayArrow />
                    </IconButton>
                  )}
                  
                  {file.status === 'error' && (
                    <IconButton
                      size="small"
                      onClick={() => retryUpload(file.id)}
                      aria-label="retry upload"
                    >
                      <Refresh />
                    </IconButton>
                  )}
                  
                  <IconButton
                    size="small"
                    onClick={() => dispatch(removeFile(file.id))}
                    aria-label="remove file"
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </Box>
            </Box>
            
            {(file.status === 'uploading' || file.status === 'paused') && (
              <LinearProgress
                variant="determinate"
                value={file.progress}
                sx={{ mt: 1 }}
              />
            )}
            
            {file.error && (
              <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                {file.error}
              </Typography>
            )}
          </Box>
        </ListItem>
      ))}
    </List>
  );
};

export default FileList;
