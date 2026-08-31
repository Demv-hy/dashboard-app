import React from 'react';
import { Box, CircularProgress, Typography, Backdrop } from '@mui/material';

const Loading = ({ 
  size = 40, 
  text = 'Cargando...', 
  overlay = false,
  height = '100%',
  width = '100%'
}) => {
  const content = (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height={height}
      width={width}
      p={2}
    >
      <CircularProgress size={size} color="primary" />
      {text && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          {text}
        </Typography>
      )}
    </Box>
  );

  if (overlay) {
    return (
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={true}
      >
        {content}
      </Backdrop>
    );
  }

  return content;
};

export default Loading;