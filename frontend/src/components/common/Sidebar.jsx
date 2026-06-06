import {
  Drawer, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Box, Typography,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardIcon    from '@mui/icons-material/Dashboard';
import PeopleIcon       from '@mui/icons-material/People';
import StoreIcon        from '@mui/icons-material/Store';
import ListAltIcon      from '@mui/icons-material/ListAlt';
import useAuth from '../../hooks/useAuth';

const DRAWER_WIDTH = 240;

const adminNav = [
  { label: 'Dashboard',  icon: <DashboardIcon />, path: '/admin/dashboard' },
  { label: 'Users',      icon: <PeopleIcon />,    path: '/admin/users'     },
  { label: 'Stores',     icon: <StoreIcon />,     path: '/admin/stores'    },
];

const userNav = [
  { label: 'Dashboard',  icon: <DashboardIcon />, path: '/user/dashboard' },
  { label: 'Stores',     icon: <ListAltIcon />,   path: '/user/stores'    },
];

const ownerNav = [
  { label: 'Dashboard',  icon: <DashboardIcon />, path: '/owner/dashboard' },
];

const navMap = {
  admin:       adminNav,
  user:        userNav,
  store_owner: ownerNav,
};

const Sidebar = () => {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const navItems  = navMap[user?.role] || [];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          bgcolor: '#1a237e',
          color: '#fff',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', pt: 1 }}>
        <List disablePadding>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  mx: 1, my: 0.5, borderRadius: 2,
                  bgcolor: isActive ? 'rgba(255,255,255,0.18)' : 'transparent',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.12)' },
                }}
              >
                <ListItemIcon sx={{ color: '#fff', minWidth: 38 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={isActive ? 700 : 400}>
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;