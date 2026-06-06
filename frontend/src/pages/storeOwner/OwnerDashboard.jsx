import { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Alert,
  Rating, Divider, Chip, Grid, CircularProgress,
  Stack, Accordion, AccordionSummary, AccordionDetails,
  LinearProgress, Tooltip,
} from '@mui/material';
import ExpandMoreIcon  from '@mui/icons-material/ExpandMore';
import StoreIcon       from '@mui/icons-material/Store';
import StarIcon        from '@mui/icons-material/Star';
import PeopleIcon      from '@mui/icons-material/People';
import TrendingUpIcon  from '@mui/icons-material/TrendingUp';
import RatersTable     from '../../components/storeOwner/RatersTable';
import { getOwnerDashboardApi } from '../../api/ownerApi';
import useAuth from '../../hooks/useAuth';

// ── Summary stat card ─────────────────────────────────────────────
const StatCard = ({ icon, label, value, color, subtitle }) => (
  <Card variant="outlined">
    <CardContent sx={{ py: 1.5, px: 2, '&:last-child': { pb: 1.5 } }}>
      <Box display="flex" alignItems="center" gap={1.5}>
        <Box
          sx={{
            bgcolor: `${color}18`,
            borderRadius: 2,
            p: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary" display="block">
            {label}
          </Typography>
          <Typography variant="h6" fontWeight={700} color={color} lineHeight={1.2}>
            {value ?? '—'}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.disabled">
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

// ── Compact rating distribution ───────────────────────────────────
const RatingDistribution = ({ raters }) => {
  const total  = raters.length;
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: raters.filter((r) => r.rating === star).length,
  }));

  return (
    <Box>
      <Typography variant="caption" fontWeight={600} color="text.secondary" display="block" mb={0.75}>
        RATING BREAKDOWN
      </Typography>
      {counts.map(({ star, count }) => {
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        return (
          <Box key={star} display="flex" alignItems="center" gap={1} mb={0.4}>
            <Typography variant="caption" sx={{ minWidth: 10, color: 'text.secondary' }}>
              {star}
            </Typography>
            <StarIcon sx={{ fontSize: 11, color: '#faaf00', flexShrink: 0 }} />
            <Tooltip title={`${count} rating${count !== 1 ? 's' : ''} · ${pct}%`}>
              <LinearProgress
                variant="determinate"
                value={pct}
                sx={{
                  flexGrow: 1,
                  height: 6,
                  borderRadius: 3,
                  bgcolor: '#eeeeee',
                  '& .MuiLinearProgress-bar': { borderRadius: 3 },
                }}
              />
            </Tooltip>
            <Typography variant="caption" sx={{ minWidth: 16, textAlign: 'right', color: 'text.secondary' }}>
              {count}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

// ── Main component ────────────────────────────────────────────────
const OwnerDashboard = () => {
  const { user }      = useAuth();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    getOwnerDashboardApi()
      .then((res) => setData(res.data.data))
      .catch(() => setError('Failed to load dashboard. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={300}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!data)  return null;

  return (
    <Box>
      {/* Page header */}
      <Box mb={3}>
        <Typography variant="h5" fontWeight={700}>My Store Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {user?.name?.split(' ')[0]}. Here's how your store is performing.
        </Typography>
      </Box>

      {/* No stores */}
      {data.message && data.stores.length === 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>{data.message}</Alert>
      )}

      {/* Summary stat cards */}
      {data.stores.length > 0 && (
        <Grid container spacing={2} mb={3}>
          <Grid item xs={12} sm={4}>
            <StatCard
              icon={<StoreIcon sx={{ color: '#1976d2', fontSize: 22 }} />}
              label="Total Stores"
              value={data.totalStores}
              color="#1976d2"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatCard
              icon={<StarIcon sx={{ color: '#ed6c02', fontSize: 22 }} />}
              label="Overall Average"
              value={data.overallAverage ? `${data.overallAverage} / 5` : 'No ratings'}
              color="#ed6c02"
              subtitle={data.overallAverage ? 'across all stores' : null}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatCard
              icon={<PeopleIcon sx={{ color: '#2e7d32', fontSize: 22 }} />}
              label="Total Reviews"
              value={data.totalRatings}
              color="#2e7d32"
              subtitle="from all customers"
            />
          </Grid>
        </Grid>
      )}

      {/* Per-store accordion cards */}
      {data.stores.map((store) => (
        <Accordion
          key={store.id}
          expanded={expanded === store.id || data.stores.length === 1}
          onChange={() => setExpanded(expanded === store.id ? false : store.id)}
          sx={{
            mb: 2,
            borderRadius: '10px !important',
            '&:before': { display: 'none' },
            border: '1px solid #e0e0e0',
          }}
          elevation={1}
        >
          {/* Header */}
          <AccordionSummary
            expandIcon={data.stores.length > 1 ? <ExpandMoreIcon /> : null}
            sx={{ borderRadius: 2, minHeight: 56, '& .MuiAccordionSummary-content': { my: 1 } }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              width="100%"
              pr={1}
              flexWrap="wrap"
              gap={1}
            >
              <Box display="flex" alignItems="center" gap={1.2}>
                <StoreIcon color="primary" fontSize="small" />
                <Box>
                  <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
                    {store.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {store.address}
                  </Typography>
                </Box>
              </Box>

              <Stack direction="row" spacing={1} alignItems="center">
                {store.average_rating ? (
                  <>
                    <Rating value={store.average_rating} precision={0.1} readOnly size="small" />
                    <Chip
                      label={`${store.average_rating.toFixed(1)} / 5`}
                      color="warning"
                      size="small"
                      sx={{ fontWeight: 700, fontSize: '0.72rem' }}
                    />
                  </>
                ) : (
                  <Chip label="No ratings yet" size="small" variant="outlined" />
                )}
                <Chip
                  icon={<PeopleIcon sx={{ fontSize: '13px !important' }} />}
                  label={`${store.rating_count} review${store.rating_count !== 1 ? 's' : ''}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontSize: '0.72rem' }}
                />
              </Stack>
            </Box>
          </AccordionSummary>

          {/* Body */}
          <AccordionDetails sx={{ pt: 0, px: 2.5, pb: 2.5 }}>
            <Divider sx={{ mb: 2 }} />

            {/* Distribution + score side by side — compact */}
            {store.raters.length > 0 && (
              <Grid container spacing={2} mb={2} alignItems="center">
                {/* Left: distribution bars */}
                <Grid item xs={12} sm={7}>
                  <RatingDistribution raters={store.raters} />
                </Grid>

                {/* Right: compact score display */}
                <Grid item xs={12} sm={5}>
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    sx={{
                      bgcolor: '#fff8e1',
                      borderRadius: 2,
                      py: 1.5,
                      px: 2,
                      border: '1px solid #ffe082',
                    }}
                  >
                    <TrendingUpIcon sx={{ fontSize: 22, color: '#ed6c02', mb: 0.3 }} />
                    <Typography variant="h4" fontWeight={800} color="warning.main" lineHeight={1}>
                      {store.average_rating?.toFixed(1)}
                    </Typography>
                    <Rating
                      value={store.average_rating}
                      precision={0.1}
                      readOnly
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                    <Typography variant="caption" color="text.secondary" mt={0.4}>
                      {store.rating_count} review{store.rating_count !== 1 ? 's' : ''}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            )}

            {/* Raters table */}
            <Typography variant="caption" fontWeight={600} color="text.secondary" display="block" mb={1}>
              CUSTOMER REVIEWS
            </Typography>
            <RatersTable raters={store.raters} />
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default OwnerDashboard;