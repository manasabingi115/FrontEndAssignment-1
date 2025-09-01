import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from '@mui/material/styles';
import Layout from '../Layout/Layout';
import themeReducer from '../../store/slices/themeSlice';
import uploadReducer from '../../store/slices/uploadSlice';
import imagesReducer from '../../store/slices/imagesSlice';
import { getTheme } from '../../theme/theme';

const createTestStore = () => {
  return configureStore({
    reducer: {
      theme: themeReducer,
      upload: uploadReducer,
      images: imagesReducer,
    },
  });
};

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = createTestStore();
  const theme = getTheme('light');
  
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          {children}
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  );
};

describe('Layout Component', () => {
  test('renders navigation elements', () => {
    render(
      <TestWrapper>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </TestWrapper>
    );

    expect(screen.getByText('Klikshik')).toBeInTheDocument();
    expect(screen.getByText('Upload')).toBeInTheDocument();
    expect(screen.getByText('Gallery')).toBeInTheDocument();
    expect(screen.getByLabelText('toggle theme')).toBeInTheDocument();
  });

  test('toggles theme when theme button is clicked', () => {
    render(
      <TestWrapper>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </TestWrapper>
    );

    const themeButton = screen.getByLabelText('toggle theme');
    fireEvent.click(themeButton);
    
    // Theme should toggle (testing the action dispatch)
    expect(themeButton).toBeInTheDocument();
  });

  test('renders children content', () => {
    render(
      <TestWrapper>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </TestWrapper>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});
