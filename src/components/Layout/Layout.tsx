import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Container,
} from '@mui/material';
import {
  Brightness4,
  Brightness7,
  Upload,
  PhotoLibrary,
} from '@mui/icons-material';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { toggleTheme } from '../../store/slices/themeSlice';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const isUploadPage = location.pathname === '/' || location.pathname === '/upload';
  const isCarouselPage = location.pathname === '/carousel';

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Klikshik
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
            <Button
              color="inherit"
              startIcon={<Upload />}
              onClick={() => navigate('/upload')}
              variant={isUploadPage ? 'outlined' : 'text'}
              sx={{ 
                borderColor: isUploadPage ? 'currentColor' : 'transparent',
                '&:hover': { borderColor: 'currentColor' }
              }}
            >
              Upload
            </Button>
            <Button
              color="inherit"
              startIcon={<PhotoLibrary />}
              onClick={() => navigate('/carousel')}
              variant={isCarouselPage ? 'outlined' : 'text'}
              sx={{ 
                borderColor: isCarouselPage ? 'currentColor' : 'transparent',
                '&:hover': { borderColor: 'currentColor' }
              }}
            >
              Gallery
            </Button>
          </Box>

          <IconButton
            color="inherit"
            onClick={handleThemeToggle}
            aria-label="toggle theme"
          >
            {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {children}
      </Container>
    </Box>
  );
};

export default Layout;
