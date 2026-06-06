export const ROLES = {
  ADMIN:       'admin',
  USER:        'user',
  STORE_OWNER: 'store_owner',
};

export const ROLE_LABELS = {
  admin:       'Admin',
  user:        'User',
  store_owner: 'Store Owner',
};

export const ROUTES = {
  LOGIN:            '/login',
  SIGNUP:           '/signup',
  ADMIN_DASHBOARD:  '/admin/dashboard',
  ADMIN_USERS:      '/admin/users',
  ADMIN_USER_DETAIL:'/admin/users/:id',
  ADMIN_ADD_USER:   '/admin/users/add',
  ADMIN_STORES:     '/admin/stores',
  ADMIN_ADD_STORE:  '/admin/stores/add',
  USER_DASHBOARD:   '/user/dashboard',
  USER_STORES:      '/user/stores',
  OWNER_DASHBOARD:  '/owner/dashboard',
};