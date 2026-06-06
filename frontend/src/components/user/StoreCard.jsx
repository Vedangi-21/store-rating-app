import {
  Card, CardContent, Typography, Box, Rating,
  Button, Chip, Divider, Tooltip,
} from '@mui/material';
import StoreIcon     from '@mui/icons-material/Store';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon      from '@mui/icons-material/Star';

const StoreCard = ({ store, onRate }) => {
  const hasRated     = store.user_rating !== null && store.user_rating !== undefined;
  const avgRating    = parseFloat(store.average_rating) || 0;
  const ratingCount  = parseInt(store.rating_count)     || 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>

        {/* Store name */}
        <Box display="flex" alignItems="flex-start" gap={1} mb={0.5}>
          <StoreIcon color="primary" sx={{ mt: 0.3, flexShrink: 0 }} />
          <Tooltip title={store.name}>
            <Typography
              variant="h6"
              sx={{
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                lineHeight: 1.3,
              }}
            >
              {store.name}
            </Typography>
          </Tooltip>
        </Box>

        {/* Address */}
        <Box display="flex" alignItems="flex-start" gap={0.5} mb={2}>
          <LocationOnIcon fontSize="small" color="action" sx={{ mt: 0.2, flexShrink: 0 }} />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {store.address}
          </Typography>
        </Box>

        <Divider sx={{ mb: 1.5 }} />

        {/* Overall rating */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="body2" color="text.secondary">Overall</Typography>
          <Box display="flex" alignItems="center" gap={0.5}>
            {avgRating > 0 ? (
              <>
                <Rating value={avgRating} precision={0.1} readOnly size="small" />
                <Typography variant="caption" color="text.secondary">
                  {avgRating.toFixed(1)} ({ratingCount})
                </Typography>
              </>
            ) : (
              <Typography variant="caption" color="text.secondary">No ratings yet</Typography>
            )}
          </Box>
        </Box>

        {/* User's own rating */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="text.secondary">Your Rating</Typography>
          {hasRated ? (
            <Chip
              icon={<StarIcon sx={{ fontSize: '14px !important' }} />}
              label={`${store.user_rating} / 5`}
              color="success"
              size="small"
              variant="filled"
            />
          ) : (
            <Chip label="Not rated yet" size="small" variant="outlined" color="default" />
          )}
        </Box>
      </CardContent>

      {/* Action button */}
      <Box sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant={hasRated ? 'outlined' : 'contained'}
          color={hasRated ? 'success' : 'primary'}
          onClick={() => onRate(store)}
          size="small"
        >
          {hasRated ? 'Update My Rating' : 'Rate This Store'}
        </Button>
      </Box>
    </Card>
  );
};

export default StoreCard;