import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useRouter } from 'next/router';
import { Layout } from '@/ui/Layout';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App({ Component, pageProps, isAuthenticated, tf }: AppProps & { isAuthenticated: boolean, tf: string }) {
  const router = useRouter();
  const isLoginPage = router.pathname === '/login';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isLoginPage ? (
        <Component {...pageProps} />
      ) : (
        <Layout isAuthenticated={isAuthenticated}>
          <Component {...pageProps} />
        </Layout>
      )}
    </ThemeProvider>
  );
}

App.getInitialProps = async ({ ctx }: { ctx: { req?: { headers: { [key: string]: string | string[] | undefined } } } }) => {
  const { req } = ctx;
  let isAuthenticated = false;

  if (req?.headers['x-is-authenticated']) {
    isAuthenticated = req.headers['x-is-authenticated'] === 'true';
  }
  const tf = (req as any)?.cookies.theme || 'light';
  return { isAuthenticated, tf };
};

export default App;
