import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  FormHelperText,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { createUserApi } from '../../api/adminApi';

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

  password: yup
    .string()
    .min(8, 'Min 8 characters')
    .max(16, 'Max 16 characters')
    .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      'Must contain at least one special character'
    )
    .required('Password is required'),

  role: yup
    .string()
    .oneOf(['admin', 'user', 'store_owner'])
    .required('Role is required'),
});

const AddUser = () => {
  const navigate = useNavigate();

  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      role: 'user',
    },
  });

  const onSubmit = async (data) => {
    setApiError('');
    setSuccess('');

    try {
      await createUserApi(data);

      setSuccess('User created successfully!');

      setTimeout(() => {
        navigate('/admin/users');
      }, 1500);
    } catch (err) {
      setApiError(
        err.response?.data?.message || 'Failed to create user.'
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
        onClick={() => navigate('/admin/users')}
        sx={{ mb: 2 }}
      >
        Back to Users
      </Button>

      <Typography
        variant="h4"
        fontWeight={700}
        gutterBottom
      >
        Add New User
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Create a new system user and assign the appropriate role.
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
              label="Full Name"
              fullWidth
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              label="Email Address"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  error={!!errors.role}
                >
                  <InputLabel>Role</InputLabel>

                  <Select
                    {...field}
                    label="Role"
                  >
                    <MenuItem value="admin">
                      Admin
                    </MenuItem>

                    <MenuItem value="user">
                      User
                    </MenuItem>

                    <MenuItem value="store_owner">
                      Store Owner
                    </MenuItem>
                  </Select>

                  {errors.role && (
                    <FormHelperText>
                      {errors.role.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />

            <TextField
              label="Address"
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
                  : 'Create User'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddUser;