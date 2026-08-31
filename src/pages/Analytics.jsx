import React from 'react';
import { Grid, Typography, Paper } from '@mui/material';
import { useApi } from '../hooks/useApi';
import ChartCard from '../components/dashboard/ChartCard';

const Analytics = () => {
  const { data: userActivity, loading: userLoading } = useApi('/analytics/user-activity');
  const { data: conversionData, loading: conversionLoading } = useApi('/analytics/conversion');
  const { data: trafficSources, loading: trafficLoading } = useApi('/analytics/traffic-sources');

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Analytics
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <ChartCard 
              title="Actividad de Usuarios" 
              data={userActivity} 
              type="line"
              loading={userLoading}
            />
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <ChartCard 
              title="Tasa de Conversión" 
              data={conversionData} 
              type="bar"
              loading={conversionLoading}
            />
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <ChartCard 
              title="Fuentes de Tráfico" 
              data={trafficSources} 
              type="pie"
              loading={trafficLoading}
            />
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
};

export default Analytics;