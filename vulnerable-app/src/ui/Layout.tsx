import { ReactNode, FC } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton,
  Button,
  Container,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import Link from 'next/link';

type LayoutProps = {
  children: ReactNode;
  isAuthenticated: boolean;
}

export const Layout: FC<LayoutProps> = ({ children, isAuthenticated }) => {
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      window.location.href = '/login';
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Next.js App
          </Typography>
          {isAuthenticated && (
            <Button 
              color="inherit" 
              startIcon={<AdminPanelSettingsIcon />}
              onClick={() => window.location.href = '/admin'}
              sx={{ mr: 2 }}
            >
              Admin
            </Button>
          )}
          {isAuthenticated ? (
            <Button 
              color="inherit" 
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          ) : (
            <Link href="/login">
              <Button color="inherit">
                Login
              </Button>
            </Link>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg">
        <Box sx={{ my: 4 }}>
          {children}
        </Box>
      </Container>
    </>
  );
};
