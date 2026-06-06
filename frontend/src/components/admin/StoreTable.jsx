import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, TableSortLabel, Rating, Typography,
} from '@mui/material';

const StoreTable = ({ stores, sortBy, sortOrder, onSort }) => {
  const createSortHandler = (col) => () => {
    const isAsc = sortBy === col && sortOrder === 'ASC';
    onSort(col, isAsc ? 'DESC' : 'ASC');
  };

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
      <Table size="small">
        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
          <TableRow>
            {['name', 'email', 'address'].map((col) => (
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
            <TableCell sx={{ fontWeight: 700 }}>Owner</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Avg. Rating</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stores.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                No stores found.
              </TableCell>
            </TableRow>
          ) : (
            stores.map((s) => (
              <TableRow key={s.id} hover>
                <TableCell>{s.name}</TableCell>
                <TableCell>{s.email}</TableCell>
                <TableCell sx={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {s.address}
                </TableCell>
                <TableCell>{s.owner_name || <Typography variant="caption" color="text.secondary">Unassigned</Typography>}</TableCell>
                <TableCell>
                  {s.average_rating ? (
                    <Rating value={parseFloat(s.average_rating)} precision={0.1} readOnly size="small" />
                  ) : (
                    <Typography variant="caption" color="text.secondary">No ratings</Typography>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StoreTable;