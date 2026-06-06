import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Typography, Card, CardContent, Chip,
  Grid, Button, Alert, Divider, Rating,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getUserDetailApi } from '../../api/adminApi';
import { ROLE_LABELS } from '../../utils/constants';

const roleColor = { admin: 'error', user: 'primary', store_owner: 'success' };

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user,  setUser]  = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getUserDetailApi(id)
      .then((res) => setUser(res.data.data.user))
      .catch(() => setError('Failed to load user details.'));
  }, [id]);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!user) return null;

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/admin/users')}
        sx={{ mb: 2 }}
      >
        Back to Users
      </Button>

      <Typography variant="h5" gutterBottom>User Details</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Full Name</Typography>
              <Typography variant="body1" fontWeight={600}>{user.name}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Email</Typography>
              <Typography variant="body1">{user.email}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Address</Typography>
              <Typography variant="body1">{user.address}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Role</Typography>
              <Box mt={0.5}>
                <Chip
                  label={ROLE_LABELS[user.role]}
                  color={roleColor[user.role]}
                  size="small"
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {user.role === 'store_owner' && user.stores?.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom>Owned Stores</Typography>
          {user.stores.map((store) => (
            <Card key={store.store_id} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="body1" fontWeight={600}>{store.store_name}</Typography>
                <Divider sx={{ my: 1 }} />
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">Average Rating:</Typography>
                  {store.average_rating ? (
                    <>
                      <Rating value={parseFloat(store.average_rating)} precision={0.1} readOnly size="small" />
                      <Typography variant="body2">({store.average_rating})</Typography>
                    </>
                  ) : (
                    <Typography variant="body2" color="text.secondary">No ratings yet</Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </>
      )}
    </Box>
  );
};

export default UserDetail;