import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { createStoreApi } from '../../api/adminApi';

const schema = yup.object({
  name: yup
    .string()
    .min(20, 'Min 20 characters')
    .max(60, 'Max 60 characters')
    .required('Name is required'),

  email: yup
    .string()
    .email('Invalid email')
    .required('Email is required'),

  address: yup
    .string()
    .max(400, 'Max 400 characters')
    .required('Address is required'),

  owner_id: yup
    .string()
    .nullable()
    .transform((v) => (v === '' ? null : v)),
});

const AddStore = () => {
  const navigate = useNavigate();

  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setApiError('');
    setSuccess('');

    try {
      await createStoreApi(data);

      setSuccess('Store created successfully!');

      setTimeout(() => {
        navigate('/admin/stores');
      }, 1500);
    } catch (err) {
      setApiError(
        err.response?.data?.message || 'Failed to create store.'
      );
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 1000,
        mx: 'auto',
      }}
    >
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/admin/stores')}
        sx={{ mb: 2 }}
      >
        Back to Stores
      </Button>

      <Typography
        variant="h4"
        fontWeight={700}
        gutterBottom
      >
        Add New Store
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Create a new store and optionally assign it to a store owner.
      </Typography>

      {apiError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {apiError}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: '1fr 1fr',
              },
              gap: 3,
            }}
          >
            <TextField
              label="Store Name"
              fullWidth
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              label="Store Email"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Owner ID (Optional)"
              type="number"
              fullWidth
              {...register('owner_id')}
              helperText={
                errors.owner_id?.message ||
                'Enter the ID of a Store Owner user'
              }
            />

            <Box />

            <TextField
              label="Store Address"
              multiline
              rows={4}
              fullWidth
              {...register('address')}
              error={!!errors.address}
              helperText={errors.address?.message}
              sx={{
                gridColumn: {
                  md: '1 / span 2',
                },
              }}
            />

            <Box
              sx={{
                gridColumn: {
                  md: '1 / span 2',
                },
                display: 'flex',
                justifyContent: 'flex-end',
              }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                sx={{
                  minWidth: 180,
                  height: 48,
                }}
              >
                {isSubmitting
                  ? 'Creating...'
                  : 'Create Store'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddStore;