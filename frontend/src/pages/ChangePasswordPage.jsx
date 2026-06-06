import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { changePasswordApi } from '../api/authApi';
import useAuth from '../hooks/useAuth';

const schema = yup.object({
  currentPassword: yup.string().required('Current password is required'),
  newPassword: yup.string()
    .min(8, 'Min 8 characters').max(16, 'Max 16 characters')
    .matches(/[A-Z]/, 'Must have at least one uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Must have at least one special character')
    .required('New password is required'),
});

const ChangePasswordPage = () => {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [apiError, setApiError] = useState('');
  const [success,  setSuccess]  = useState('');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setApiError(''); setSuccess('');
    try {
      await changePasswordApi(data);
      setSuccess('Password changed successfully!');
      reset();
      const role = user?.role;
      setTimeout(() => {
        if (role === 'admin') navigate('/admin/dashboard');
        else if (role === 'user') navigate('/user/dashboard');
        else navigate('/owner/dashboard');
      }, 1500);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to change password.');
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Card sx={{ width: '100%', maxWidth: 460 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>Change Password</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Update your account password below.
          </Typography>

          {apiError && <Alert severity="error"   sx={{ mb: 2 }}>{apiError}</Alert>}
          {success  && <Alert severity="success"  sx={{ mb: 2 }}>{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} display="flex" flexDirection="column" gap={2}>
            <TextField
              label="Current Password"
              type="password"
              fullWidth
              {...register('currentPassword')}
              error={!!errors.currentPassword}
              helperText={errors.currentPassword?.message}
            />
            <TextField
              label="New Password"
              type="password"
              fullWidth
              {...register('newPassword')}
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message || '8–16 chars, 1 uppercase, 1 special char'}
            />
            <Button type="submit" variant="contained" size="large" fullWidth disabled={isSubmitting}>
              {isSubmitting ? 'Changing...' : 'Change Password'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ChangePasswordPage;