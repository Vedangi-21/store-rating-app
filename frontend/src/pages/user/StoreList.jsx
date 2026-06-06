import { useEffect, useState, useCallback } from 'react';
import {
  Box, Typography, Grid, TextField, InputAdornment,
  Alert, CircularProgress, Chip, Stack,
} from '@mui/material';
import SearchIcon   from '@mui/icons-material/Search';
import StoreCard    from '../../components/user/StoreCard';
import RatingDialog from '../../components/user/RatingDialog';
import { getStoresApi, submitRatingApi, updateRatingApi } from '../../api/storeApi';

const StoreList = () => {
  const [stores,        setStores]        = useState([]);
  const [search,        setSearch]        = useState('');
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');
  const [success,       setSuccess]       = useState('');
  const [dialogOpen,    setDialogOpen]    = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [submitting,    setSubmitting]    = useState(false);

  const fetchStores = useCallback(() => {
    setLoading(true);
    setError('');
    getStoresApi({ search })
      .then((res) => setStores(res.data.data.stores))
      .catch(() => setError('Failed to load stores. Please try again.'))
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => fetchStores(), 300);
    return () => clearTimeout(timer);
  }, [fetchStores]);

  const handleRate = (store) => {
    setSelectedStore(store);
    setDialogOpen(true);
    setError('');
    setSuccess('');
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedStore(null);
  };

  const handleRatingSubmit = async (storeId, rating, isUpdate) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      if (isUpdate) {
        await updateRatingApi(storeId, { rating });
        setSuccess('Your rating has been updated successfully!');
      } else {
        await submitRatingApi({ store_id: storeId, rating });
        setSuccess('Your rating has been submitted successfully!');
      }
      handleDialogClose();
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const ratedCount    = stores.filter((s) => s.user_rating !== null && s.user_rating !== undefined).length;
  const notRatedCount = stores.length - ratedCount;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>All Stores</Typography>

      {error   && (
        <Alert severity="error"   sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Search + summary chips */}
      <Box display="flex" alignItems="center" gap={2} mb={3} flexWrap="wrap">
        <TextField
          placeholder="Search stores by name or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        {!loading && (
          <Stack direction="row" spacing={1}>
            <Chip label={`${stores.length} stores`}    size="small" color="primary" variant="outlined" />
            <Chip label={`${ratedCount} rated`}        size="small" color="success" variant="outlined" />
            <Chip label={`${notRatedCount} not rated`} size="small" color="warning" variant="outlined" />
          </Stack>
        )}
      </Box>

      {/* Store grid */}
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
          <CircularProgress />
        </Box>
      ) : stores.length === 0 ? (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          minHeight={200}
          gap={1}
        >
          <Typography variant="h6" color="text.secondary">No stores found</Typography>
          <Typography variant="body2" color="text.secondary">
            {search ? `No results for "${search}". Try a different search.` : 'No stores available yet.'}
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {stores.map((store) => (
            <Grid item xs={12} sm={6} md={4} key={store.id}>
              <StoreCard store={store} onRate={handleRate} />
            </Grid>
          ))}
        </Grid>
      )}

      <RatingDialog
        open={dialogOpen}
        store={selectedStore}
        onClose={handleDialogClose}
        onSubmit={handleRatingSubmit}
        submitting={submitting}
      />
    </Box>
  );
};

export default StoreList;