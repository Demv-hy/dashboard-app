import React from 'react';

import {
  Box,
} from '@mui/material';

import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const drawerWidth = 240;

const Layout = ({ children }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      {}
      <Header />

      {}
      <Sidebar />

      {}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: {
            sm: `calc(100% - ${drawerWidth}px)`,
          },
        }}
      >
        {}
        <Box sx={{ height: 64 }} />

        {}
        <Box
          sx={{
            flexGrow: 1,
            p: 3,
          }}
        >
          {children}
        </Box>

        {}
        <Footer />
      </Box>
    </Box>
  );
};

export default Layout;