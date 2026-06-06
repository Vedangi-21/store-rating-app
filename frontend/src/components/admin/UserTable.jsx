import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, Chip, IconButton, Tooltip, TableSortLabel,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useNavigate } from 'react-router-dom';
import { ROLE_LABELS } from '../../utils/constants';

const roleColor = { admin: 'error', user: 'primary', store_owner: 'success' };

const UserTable = ({ users, sortBy, sortOrder, onSort }) => {
  const navigate = useNavigate();

  const createSortHandler = (col) => () => {
    const isAsc = sortBy === col && sortOrder === 'ASC';
    onSort(col, isAsc ? 'DESC' : 'ASC');
  };

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
      <Table size="small">
        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
          <TableRow>
            {['name', 'email', 'address', 'role'].map((col) => (
              <TableCell key={col}>
                <TableSortLabel
                  active={sortBy === col}
                  direction={sortBy === col ? sortOrder.toLowerCase() : 'asc'}
                  onClick={createSortHandler(col)}
                  sx={{ fontWeight: 700, textTransform: 'capitalize' }}
                >
                  {col}
                </TableSortLabel>
              </TableCell>
            ))}
            <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            users.map((u) => (
              <TableRow key={u.id} hover>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {u.address}
                </TableCell>
                <TableCell>
                  <Chip
                    label={ROLE_LABELS[u.role]}
                    color={roleColor[u.role]}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="center">
                  <Tooltip title="View Details">
                    <IconButton size="small" onClick={() => navigate(`/admin/users/${u.id}`)}>
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;