import { useEffect, useState } from 'react';
import { Box, Grid, Typography, Alert } from '@mui/material';
import PeopleIcon  from '@mui/icons-material/People';
import StoreIcon   from '@mui/icons-material/Store';
import StarIcon    from '@mui/icons-material/Star';
import StatCard    from '../../components/admin/StatCard';
import { getDashboardApi } from '../../api/adminApi';

const AdminDashboard = () => {
  const [stats, setStats]   = useState(null);
  const [error, setError]   = useState('');

  useEffect(() => {
    getDashboardApi()
      .then((res) => setStats(res.data.data))
      .catch(() => setError('Failed to load dashboard data.'));
  }, []);

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Dashboard</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Total Users"
            value={stats?.totalUsers}
            icon={<PeopleIcon sx={{ color: '#1976d2', fontSize: 32 }} />}
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Total Stores"
            value={stats?.totalStores}
            icon={<StoreIcon sx={{ color: '#2e7d32', fontSize: 32 }} />}
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            title="Total Ratings"
            value={stats?.totalRatings}
            icon={<StarIcon sx={{ color: '#ed6c02', fontSize: 32 }} />}
            color="#ed6c02"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;