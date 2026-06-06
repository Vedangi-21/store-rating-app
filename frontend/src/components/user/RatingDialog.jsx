import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Box, Typography, Rating, CircularProgress,
  Divider,
} from '@mui/material';
import StarIcon         from '@mui/icons-material/Star';
import StarBorderIcon   from '@mui/icons-material/StarBorder';
import { useState, useEffect } from 'react';

const labels = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

const RatingDialog = ({ open, store, onClose, onSubmit, submitting = false }) => {
  const [value, setValue]   = useState(0);
  const [hover, setHover]   = useState(-1);

  useEffect(() => {
    if (store) {
      setValue(store.user_rating || 0);
    }
  }, [store]);

  const handleSubmit = () => {
    if (value < 1) return;
    const isUpdate = store?.user_rating !== null && store?.user_rating !== undefined;
    onSubmit(store.id, value, isUpdate);
  };

  const displayValue = hover !== -1 ? hover : value;

  return (
    <Dialog open={open} onClose={!submitting ? onClose : undefined} maxWidth="xs" fullWidth>
      <DialogTitle>
        {store?.user_rating ? 'Update Your Rating' : 'Rate This Store'}
      </DialogTitle>

      <DialogContent>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          {store?.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {store?.address}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
          <Rating
            value={value}
            onChange={(_, newValue) => setValue(newValue)}
            onChangeActive={(_, newHover) => setHover(newHover)}
            icon={<StarIcon fontSize="large" />}
            emptyIcon={<StarBorderIcon fontSize="large" />}
            size="large"
            disabled={submitting}
          />
          <Typography
            variant="body1"
            fontWeight={600}
            color={displayValue > 0 ? 'primary.main' : 'text.secondary'}
            minHeight={24}
          >
            {displayValue > 0 ? labels[displayValue] : 'Select a rating'}
          </Typography>
        </Box>

        {store?.user_rating && (
          <Typography
            variant="caption"
            display="block"
            textAlign="center"
            color="text.secondary"
            mt={1}
          >
            Your current rating: {store.user_rating}/5
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" disabled={submitting}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={value < 1 || submitting}
          startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
        >
          {submitting ? 'Submitting...' : store?.user_rating ? 'Update Rating' : 'Submit Rating'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RatingDialog;