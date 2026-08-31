import React from 'react';

import {
  Box,
  Typography,
  Link,
  Container,
} from '@mui/material';

import {
  Facebook,
  Twitter,
  LinkedIn,
  GitHub,
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          {/* Copyright */}
          <Typography
            variant="body2"
            color="text.secondary"
          >
            © {new Date().getFullYear()} Dashboard Application.
            All rights reserved.
          </Typography>

          {/* Redes sociales */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
            }}
          >
            <Link
              href="#"
              color="inherit"
              aria-label="Facebook"
            >
              <Facebook />
            </Link>

            <Link
              href="#"
              color="inherit"
              aria-label="Twitter"
            >
              <Twitter />
            </Link>

            <Link
              href="#"
              color="inherit"
              aria-label="LinkedIn"
            >
              <LinkedIn />
            </Link>

            <Link
              href="#"
              color="inherit"
              aria-label="GitHub"
            >
              <GitHub />
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;