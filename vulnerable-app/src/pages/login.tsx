import { FC } from 'react';
import { Container, Box, Typography } from '@mui/material';
import { LoginForm } from '@/features/login/LoginForm';

const LoginPage: FC = () => (
  <Container component="main" maxWidth="xs">
    <Box
      sx={{
        marginTop: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome Back
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Please sign in to continue
      </Typography>
      <LoginForm />
    </Box>
  </Container>
);

export default LoginPage;
