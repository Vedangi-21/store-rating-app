import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Rating,
  Typography, Box, Chip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

const ratingLabel = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' };

const ratingColor = {
  1: 'error',
  2: 'warning',
  3: 'default',
  4: 'primary',
  5: 'success',
};

const RatersTable = ({ raters }) => (
  <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
    <Table size="small">
      <TableHead sx={{ bgcolor: '#f5f5f5' }}>
        <TableRow>
          <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
          <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
          <TableCell sx={{ fontWeight: 700 }}>Rating</TableCell>
          <TableCell sx={{ fontWeight: 700 }}>Submitted</TableCell>
          <TableCell sx={{ fontWeight: 700 }}>Last Updated</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {raters.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
              <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                <PersonIcon sx={{ fontSize: 36, color: 'text.disabled' }} />
                <Typography variant="body2" color="text.secondary">
                  No ratings received yet.
                </Typography>
                <Typography variant="caption" color="text.disabled">
                  Ratings from customers will appear here.
                </Typography>
              </Box>
            </TableCell>
          </TableRow>
        ) : (
          raters.map((r) => (
            <TableRow key={r.id} hover>
              <TableCell>
                <Typography variant="body2" fontWeight={600}>
                  {r.name}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {r.email}
                </Typography>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Rating value={r.rating} readOnly size="small" />
                  <Chip
                    label={ratingLabel[r.rating]}
                    color={ratingColor[r.rating]}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="caption" color="text.secondary">
                  {new Date(r.created_at).toLocaleDateString('en-IN', {
                    day: '2-digit', month: 'short', year: 'numeric',
                  })}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="caption" color="text.secondary">
                  {new Date(r.updated_at).toLocaleDateString('en-IN', {
                    day: '2-digit', month: 'short', year: 'numeric',
                  })}
                </Typography>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  </TableContainer>
);

export default RatersTable;