import { useEffect, useState } from 'react';
import {
  Box, Typography, Grid, Card, CardContent,
  Alert, CircularProgress, Divider,
} from '@mui/material';
import StorefrontIcon  from '@mui/icons-material/Storefront';
import StarIcon        from '@mui/icons-material/Star';
import RateReviewIcon  from '@mui/icons-material/RateReview';
import { useNavigate } from 'react-router-dom';
import { Button }      from '@mui/material';
import useAuth         from '../../hooks/useAuth';
import { getStoresApi } from '../../api/storeApi';

const SummaryCard = ({ icon, label, value, color }) => (
  <Card>
    <CardContent>
      <Box display="flex" alignItems="center" gap={2}>
        <Box
          sx={{
            bgcolor: `${color}22`,
            borderRadius: '50%',
            p: 1.2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary">{label}</Typography>
          <Typography variant="h5" fontWeight={700} color={color}>{value}</Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const UserDashboard = () => {
  const { user }    = useAuth();
  const navigate    = useNavigate();
  const [stores,  setStores]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    getStoresApi()
      .then((res) => setStores(res.data.data.stores))
      .catch(() => setError('Could not load store data.'))
      .finally(() => setLoading(false));
  }, []);

  const totalStores   = stores.length;
  const ratedByMe     = stores.filter((s) => s.user_rating !== null && s.user_rating !== undefined).length;
  const notRatedByMe  = totalStores - ratedByMe;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Welcome, {user?.name?.split(' ')[0]}!
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Browse stores and share your experience by submitting ratings.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={4}>
              <SummaryCard
                icon={<StorefrontIcon sx={{ color: '#1976d2', fontSize: 28 }} />}
                label="Total Stores"
                value={totalStores}
                color="#1976d2"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SummaryCard
                icon={<StarIcon sx={{ color: '#2e7d32', fontSize: 28 }} />}
                label="Stores You Rated"
                value={ratedByMe}
                color="#2e7d32"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SummaryCard
                icon={<RateReviewIcon sx={{ color: '#ed6c02', fontSize: 28 }} />}
                label="Pending Your Rating"
                value={notRatedByMe}
                color="#ed6c02"
              />
            </Grid>
          </Grid>

          <Divider sx={{ mb: 3 }} />

          <Card sx={{ maxWidth: 420 }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <StorefrontIcon color="primary" sx={{ fontSize: 40 }} />
                <Box>
                  <Typography variant="h6">Explore All Stores</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Find stores and rate your experience
                  </Typography>
                </Box>
              </Box>
              <Button variant="contained" fullWidth onClick={() => navigate('/user/stores')}>
                Browse Stores
              </Button>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
};

export default UserDashboard;