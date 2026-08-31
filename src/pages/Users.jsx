import React from 'react';
import {
  Box,
  Typography,
} from '@mui/material';

const Users = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Usuarios
      </Typography>

      <Typography color="text.secondary">
        Gestión de usuarios.
      </Typography>
    </Box>
  );
};

export default Users;