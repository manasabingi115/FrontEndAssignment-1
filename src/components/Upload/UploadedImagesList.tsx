import React from 'react';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
} from '@mui/material';
import { useAppSelector } from '../../hooks/useAppSelector';

const UploadedImagesList: React.FC = () => {
  const { uploadedImages } = useAppSelector((state) => state.upload);

  return (
    <Grid container spacing={2}>
      {uploadedImages.map((imageUrl, index) => (
        <Grid item xs={12} key={index}>
          <Card sx={{ display: 'flex', height: 80 }}>
            <CardMedia
              component="img"
              sx={{ width: 80, height: 80, objectFit: 'cover' }}
              image={imageUrl}
              alt={`Uploaded image ${index + 1}`}
            />
            <CardContent sx={{ flex: 1, p: 1, '&:last-child': { pb: 1 } }}>
              <Typography variant="caption" color="text.secondary">
                Image {index + 1}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                Successfully uploaded
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default UploadedImagesList;
