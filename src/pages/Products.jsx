import React from 'react';
import {
  Box,
  Typography,
} from '@mui/material';

const Products = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Productos
      </Typography>

      <Typography color="text.secondary">
        Gestión de productos.
      </Typography>
    </Box>
  );
};

export default Products;