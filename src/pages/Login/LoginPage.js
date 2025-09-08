import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Box, Button, TextField, Typography, Divider, CircularProgress } from '@mui/material';
import { Google as GoogleIcon, Facebook as FacebookIcon, Apple as AppleIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import logo from '../../assets/Cadastro/logo.png';

// Styled components
const SocialButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  padding: '10px',
  textTransform: 'none',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  '&:hover': {
    boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
  },
}));

const FormContainer = styled(Box)({
  maxWidth: '400px',
  margin: '0 auto',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  backgroundColor: '#fff',
});

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, socialLogin, processOAuthToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Process OAuth token if present in URL
  useEffect(() => {
    const processOAuthLogin = async () => {
      const params = new URLSearchParams(location.search);
      const token = params.get('token');
      
      if (token) {
        try {
          setIsSubmitting(true);
          setError('');
          await processOAuthToken(token);
          const from = location.state?.from?.pathname || '/';
          navigate(from, { replace: true });
        } catch (error) {
          console.error('Error processing social login:', error);
          setError('Failed to process social login. Please try again.');
        } finally {
          setIsSubmitting(false);
        }
      }
    };
    
    processOAuthLogin();
  }, [location, navigate, processOAuthToken]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    try {
      setIsSubmitting(true);
      setError('');
      await login(email, password);
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleSocialLogin = (provider) => {
    try {
      setError('');
      socialLogin(provider);
    } catch (error) {
      console.error(`Error initiating ${provider} login:`, error);
      setError(`Failed to connect with ${provider}. Please try again.`);
    }
  };

  return (
    <Box sx={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
    }}>
      {/* Left section with image and text */}
      <Box sx={{
        flex: 1,
        background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))',
        backgroundImage: 'url(/path-to-your-background-image.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '2rem',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 0,
        }
      }}>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <img 
            src={logo} 
            alt="Logo" 
            style={{ width: '120px', marginBottom: '1rem' }} 
          />
          <Typography variant="h5" component="p" sx={{ fontWeight: 'bold', mb: 2 }}>
            Making a Difference<br />Together
          </Typography>
        </Box>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', lineHeight: 1.2, mb: 2 }}>
            Join us in creating<br />a better tomorrow
          </Typography>
        </Box>
      </Box>
      
      {/* Right section with login form */}
      <Box sx={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        backgroundColor: '#fff',
      }}>
        <FormContainer>
          <Typography variant="h4" component="h1" sx={{ 
            fontWeight: 'bold', 
            mb: 3,
            textAlign: 'center',
            color: 'primary.main'
          }}>
            Welcome Back
          </Typography>
          
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
            />
            
            {error && (
              <Typography color="error" sx={{ mt: 2, textAlign: 'center' }}>
                {error}
              </Typography>
            )}
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
              {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
            
            <Box sx={{ my: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Link to="/register" style={{ color: '#1976d2', textDecoration: 'none' }}>
                  Sign up
                </Link>
              </Typography>
              <Link 
                to="/forgot-password" 
                style={{ 
                  display: 'block', 
                  marginTop: '0.5rem',
                  color: '#666',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    textDecoration: 'underline',
                  }
                }}
              >
                Forgot password?
              </Link>
            </Box>
            
            <Divider sx={{ my: 3 }}>or continue with</Divider>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
              <SocialButton
                variant="outlined"
                startIcon={<GoogleIcon />}
                onClick={() => handleSocialLogin('google')}
                disabled={isSubmitting}
              >
                Continue with Google
              </SocialButton>
              <SocialButton
                variant="outlined"
                startIcon={<FacebookIcon />}
                onClick={() => handleSocialLogin('facebook')}
                disabled={isSubmitting}
              >
                Continue with Facebook
              </SocialButton>
              <SocialButton
                variant="outlined"
                startIcon={<AppleIcon />}
                onClick={() => handleSocialLogin('apple')}
                disabled={isSubmitting}
              >
                Continue with Apple
              </SocialButton>
            </Box>
          </Box>
        </FormContainer>
      </Box>
    </Box>
  );
};

export default LoginPage;
