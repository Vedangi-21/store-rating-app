import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert, InputAdornment, IconButton,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Visibility    from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { signupApi } from '../api/authApi';

const schema = yup.object({
  name:     yup.string().min(20, 'Min 20 characters').max(60, 'Max 60 characters').required('Name is required'),
  email:    yup.string().email('Invalid email').required('Email is required'),
  address:  yup.string().max(400, 'Max 400 characters').required('Address is required'),
  password: yup.string()
    .min(8, 'Min 8 characters').max(16, 'Max 16 characters')
    .matches(/[A-Z]/, 'Must have at least one uppercase letter')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Must have at least one special character')
    .required('Password is required'),
});

const SignupPage = () => {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');
  const [success,  setSuccess]  = useState('');
  const [showPass, setShowPass] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setApiError('');
    try {
      await signupApi(data);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Signup failed. Please try again.');
    }
  };

  return (
  <Box
    sx={{
      position: 'fixed',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background:
        'linear-gradient(135deg, #1a237e 0%, #1565c0 50%, #1976d2 100%)',
      p: 3,
    }}
  >
    <Box
      sx={{
        width: '100%',
        maxWidth: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
      }}
    >
      {/* Left Branding Section */}
      <Box
        sx={{
          flex: 1,
          color: '#fff',
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Box
          sx={{
            width: 90,
            height: 90,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3,
          }}
        >
          <StorefrontIcon sx={{ fontSize: 48 }} />
        </Box>

        <Typography
          variant="h2"
          fontWeight={700}
          gutterBottom
        >
          StoreRater
        </Typography>

        <Typography
          variant="h6"
          sx={{
            opacity: 0.9,
            maxWidth: 500,
          }}
        >
          Create your account and start rating stores,
          sharing experiences, and discovering the best places.
        </Typography>
      </Box>

      {/* Signup Card */}
      <Card
        sx={{
          width: '100%',
          maxWidth: 520,
          borderRadius: 4,
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography
              variant="h4"
              fontWeight={700}
            >
              Create Account
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Join StoreRater today
            </Typography>
          </Box>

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

          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <TextField
              label="Full Name"
              fullWidth
              {...register('name')}
              error={!!errors.name}
              helperText={
                errors.name?.message ||
                'Must be between 20 and 60 characters'
              }
            />

            <TextField
              label="Email Address"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Address"
              multiline
              rows={3}
              fullWidth
              {...register('address')}
              error={!!errors.address}
              helperText={errors.address?.message}
            />

            <TextField
              label="Password"
              type={showPass ? 'text' : 'password'}
              fullWidth
              {...register('password')}
              error={!!errors.password}
              helperText={
                errors.password?.message ||
                '8-16 chars, uppercase & special character'
              }
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              sx={{
                mt: 1,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
              }}
            >
              {isSubmitting
                ? 'Creating Account...'
                : 'Create Account'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2">
              Already have an account?{' '}
              <Link
                to="/login"
                style={{
                  color: '#1976d2',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Sign In
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  </Box>
);
};

export default SignupPage;