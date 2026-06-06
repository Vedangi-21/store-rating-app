import { useEffect, useState } from 'react';
import {
  Box, Typography, TextField, Button,
  InputAdornment, Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon    from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import StoreTable from '../../components/admin/StoreTable';
import { getAdminStoresApi } from '../../api/adminApi';

const StoreManagement = () => {
  const navigate = useNavigate();
  const [stores,    setStores]    = useState([]);
  const [search,    setSearch]    = useState('');
  const [sortBy,    setSortBy]    = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [error,     setError]     = useState('');

  useEffect(() => {
    getAdminStoresApi({ search, sortBy, sortOrder })
      .then((res) => setStores(res.data.data.stores))
      .catch(() => setError('Failed to load stores.'));
  }, [search, sortBy, sortOrder]);

  const handleSort = (col, order) => { setSortBy(col); setSortOrder(order); };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Store Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/admin/stores/add')}>
          Add Store
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box mb={3}>
        <TextField
          placeholder="Search by name, email, address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>
            ),
          }}
        />
      </Box>

      <StoreTable stores={stores} sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
    </Box>
  );
};

export default StoreManagement;