import React from 'react';
import { Container, Typography, Paper, Box, TextField, Button, Switch, FormControlLabel } from '@mui/material';

const Settings = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Settings saved');
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      
      <Paper sx={{ p: 3 }}>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            fullWidth
            id="company-name"
            label="Company Name"
            name="company-name"
            autoComplete="company-name"
            autoFocus
          />
          
          <TextField
            margin="normal"
            fullWidth
            id="api-key"
            label="API Key"
            name="api-key"
            autoComplete="api-key"
          />
          
          <FormControlLabel
            control={<Switch name="notifications" />}
            label="Enable Notifications"
          />
          
          <FormControlLabel
            control={<Switch name="dark-mode" />}
            label="Dark Mode"
          />
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Save Settings
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Settings;