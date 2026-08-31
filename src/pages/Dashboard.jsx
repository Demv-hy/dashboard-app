import React from 'react';
import { Grid } from '@mui/material';
import StatsCard from '../components/dashboard/StatsCard';
import ChartCard from '../components/dashboard/ChartCard';
import DataTable from '../components/dashboard/DataTable';
import { useApi } from '../hooks/useApi';

const Dashboard = () => {
  const { data: stats, loading: statsLoading } = useApi('/stats');
  const { data: chartData, loading: chartLoading } = useApi('/charts');
  const { data: tableData, loading: tableLoading } = useApi('/data');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard 
            title="Usuarios" 
            value={stats?.users || 0} 
            loading={statsLoading}
            icon="people"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard 
            title="Ventas" 
            value={stats?.sales || 0} 
            loading={statsLoading}
            icon="shopping_cart"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard 
            title="Ingresos" 
            value={`$${stats?.revenue || 0}`} 
            loading={statsLoading}
            icon="attach_money"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard 
            title="Tasa de Conversión" 
            value={`${stats?.conversionRate || 0}%`} 
            loading={statsLoading}
            icon="trending_up"
          />
        </Grid>
        
        <Grid item xs={12} md={8}>
          <ChartCard 
            title="Ventas Mensuales" 
            data={chartData?.monthlySales} 
            loading={chartLoading}
          />
        </Grid>
        
        <Grid item xs={12} md={4}>
          <ChartCard 
            title="Categorías Populares" 
            data={chartData?.categories} 
            type="pie"
            loading={chartLoading}
          />
        </Grid>
        
        <Grid item xs={12}>
          <DataTable 
            title="Transacciones Recientes" 
            data={tableData?.transactions} 
            loading={tableLoading}
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;