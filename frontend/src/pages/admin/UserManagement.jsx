import { useEffect, useState } from 'react';
import {
  Box, Typography, TextField, MenuItem, Select,
  FormControl, InputLabel, Button, InputAdornment,
  Alert, Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon    from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import UserTable from '../../components/admin/UserTable';
import { getUsersApi } from '../../api/adminApi';

const UserManagement = () => {
  const navigate = useNavigate();
  const [users,     setUsers]     = useState([]);
  const [search,    setSearch]    = useState('');
  const [role,      setRole]      = useState('');
  const [sortBy,    setSortBy]    = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');
  const [error,     setError]     = useState('');

  const fetchUsers = () => {
    getUsersApi({ search, role, sortBy, sortOrder })
      .then((res) => setUsers(res.data.data.users))
      .catch(() => setError('Failed to load users.'));
  };

  useEffect(() => { fetchUsers(); }, [search, role, sortBy, sortOrder]);

  const handleSort = (col, order) => { setSortBy(col); setSortOrder(order); };

  return (
    <Box>
      {/* ── Page header ── */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>User Management</Typography>
          {/* <Typography variant="body2" color="text.secondary" mt={0.3}>
            Manage all registered users across roles
          </Typography> */}
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/admin/users/add')}
          size="medium"
          sx={{ px: 3, py: 1.2, borderRadius: 2, whiteSpace: 'nowrap' }}
        >
          Add User
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* ── Filters row ── */}
      <Paper
        variant="outlined"
        sx={{ p: 2.5, mb: 3, borderRadius: 2, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}
      >
        <TextField
          placeholder="Search by name, email or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1, minWidth: 240 }}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
          }}
        />

        <FormControl sx={{ minWidth: 180 }} size="small">
          <InputLabel>Filter by Role</InputLabel>
          <Select
            value={role}
            label="Filter by Role"
            onChange={(e) => setRole(e.target.value)}
          >
            <MenuItem value="">All Roles</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="store_owner">Store Owner</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      {/* ── Table ── */}
      <UserTable
        users={users}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
      />
    </Box>
  );
};

export default UserManagement;