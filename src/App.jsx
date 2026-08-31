import React from 'react';

import { Routes, Route } from 'react-router-dom';

import {
  ThemeProvider,
  createTheme,
} from '@mui/material/styles';

import CssBaseline from '@mui/material/CssBaseline';

import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Users from './pages/Users';
import Products from './pages/Products';
import Revenue from './pages/Revenue';
import Reports from './pages/Reports';

import Layout from './components/layout/Layout';

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#1976d2',
    },

    secondary: {
      main: '#dc004e',
    },

    background: {
      default: '#f5f5f5',
    },
  },

  typography: {
    fontFamily: [
      'Roboto',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/analytics"
            element={<Analytics />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/users"
            element={<Users />}
          />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/revenue"
            element={<Revenue />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />
        </Routes>
      </Layout>
    </ThemeProvider>
  );
}

export default App;