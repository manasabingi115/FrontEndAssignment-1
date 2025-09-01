import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { Box } from '@mui/material';
import { useAppSelector } from './hooks/useAppSelector';
import { getTheme } from './theme/theme';
import Layout from './components/Layout/Layout';
import UploadScreen from './screens/UploadScreen';
import CarouselScreen from './screens/CarouselScreen';

function App() {
  const themeMode = useAppSelector((state) => state.theme.mode);
  const theme = getTheme(themeMode);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Layout>
          <Routes>
            <Route path="/" element={<UploadScreen />} />
            <Route path="/upload" element={<UploadScreen />} />
            <Route path="/carousel" element={<CarouselScreen />} />
          </Routes>
        </Layout>
      </Box>
    </ThemeProvider>
  );
}

export default App;
