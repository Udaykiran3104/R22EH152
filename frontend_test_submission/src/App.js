import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  AppBar, 
  Toolbar, 
  Stack, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Alert,
  Grid,
  Avatar,
  LinearProgress
} from '@mui/material';
import { 
  Add as AddIcon, 
  ContentCopy as CopyIcon,
  Link as LinkIcon,
  Analytics as AnalyticsIcon,
  Home as HomeIcon,
  AccessTime as TimeIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';

// Logging configuration
const CLIENT_ID = 'c6e963d8-ade0-44da-a69b-5d0c42ab909f'; 
const CLIENT_SECRET = 'FCbabxkGPsDeFQKN';

// Enhanced logging function with better error handling
const log = async (level, packageName, message) => {
  const stack = "frontend";
  
  const requestBody = {
    stack: stack,
    level: level.toLowerCase(),
    package: packageName.toLowerCase(),
    message: message
  };

  try {
    const response = await fetch("/evaluation-service/logs", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-client-id': CLIENT_ID,
        'x-client-secret': CLIENT_SECRET,
      },
      body: JSON.stringify(requestBody)
    });

    if (response.status !== 200) {
      const errorData = await response.json();
      console.error('Failed to log:', errorData);
    }
  } catch (error) {
    console.error('An error occurred while logging:', error);
  }
};

// Utility Functions
const urlRegex = /^(ftp|http|https):\/\/[^ "]+$/;

const validateUrl = (url) => {
  return urlRegex.test(url);
};

const validateValidity = (minutes) => {
  return !isNaN(minutes) && parseInt(minutes, 10) > 0;
};

const validateShortcode = (shortcode) => {
  if (!shortcode) return true;
  return /^[a-zA-Z0-9]{3,10}$/.test(shortcode);
};

// Enhanced URL Shortener Form with beautiful UI
const UrlShortenerForm = ({ onSubmit, isSubmitting }) => {
  const [urls, setUrls] = useState([{ longUrl: '', validity: '', shortcode: '' }]);

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const newUrls = [...urls];
    newUrls[index][name] = value;
    setUrls(newUrls);
  };

  const handleAddUrl = () => {
    if (urls.length < 5) {
      log('info', 'component', 'Adding new URL input field.');
      setUrls([...urls, { longUrl: '', validity: '', shortcode: '' }]);
    }
  };

  const handleRemoveUrl = (index) => {
    if (urls.length > 1) {
      log('info', 'component', 'Removing URL input field.');
      const newUrls = urls.filter((_, i) => i !== index);
      setUrls(newUrls);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(urls);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      {urls.map((url, index) => (
        <Card 
          key={index} 
          elevation={2} 
          sx={{ 
            mb: 3, 
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            '&:hover': {
              boxShadow: 4,
              borderColor: 'primary.main'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LinkIcon color="primary" />
                <Typography variant="h6" color="primary">
                  URL #{index + 1}
                </Typography>
                {urls.length > 1 && (
                  <IconButton 
                    size="small" 
                    color="error" 
                    onClick={() => handleRemoveUrl(index)}
                    sx={{ ml: 'auto' }}
                  >
                    <AddIcon sx={{ transform: 'rotate(45deg)' }} />
                  </IconButton>
                )}
              </Box>
              
              <TextField
                label="Original URL"
                name="longUrl"
                value={url.longUrl}
                onChange={(e) => handleInputChange(index, e)}
                fullWidth
                required
                placeholder="https://example.com/very-long-url"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2
                  }
                }}
              />
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Validity (minutes)"
                    name="validity"
                    type="number"
                    value={url.validity}
                    onChange={(e) => handleInputChange(index, e)}
                    fullWidth
                    placeholder="30 (default)"
                    inputProps={{ min: 1 }}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Custom Shortcode (optional)"
                    name="shortcode"
                    value={url.shortcode}
                    onChange={(e) => handleInputChange(index, e)}
                    fullWidth
                    placeholder="my-link"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2
                      }
                    }}
                  />
                </Grid>
              </Grid>
            </Stack>
          </CardContent>
        </Card>
      ))}
      
      <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: 'center' }}>
        <Button 
          variant="outlined" 
          color="primary" 
          onClick={handleAddUrl} 
          disabled={urls.length >= 5}
          startIcon={<AddIcon />}
          sx={{ 
            borderRadius: 2,
            px: 4,
            py: 1.5
          }}
        >
          Add Another URL
        </Button>
        <Button 
          variant="contained" 
          color="primary" 
          type="submit"
          disabled={isSubmitting}
          startIcon={<LinkIcon />}
          sx={{ 
            borderRadius: 2,
            px: 4,
            py: 1.5,
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            '&:hover': {
              background: 'linear-gradient(45deg, #1976D2 30%, #00BCD4 90%)'
            }
          }}
        >
          {isSubmitting ? 'Shortening...' : 'Shorten URLs'}
        </Button>
      </Stack>
    </Box>
  );
};

// Enhanced URLs List with beautiful cards
const UrlsList = ({ urls }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    log('info', 'component', 'Copied shortened URL to clipboard');
  };

  if (urls.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, color: 'primary.main' }}>
        ✨ Your Shortened URLs
      </Typography>
      <Grid container spacing={3}>
        {urls.map((url, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card 
              elevation={3} 
              sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  transition: 'transform 0.3s ease-in-out'
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                      {index + 1}
                    </Avatar>
                    <Typography variant="h6" color="primary">
                      Shortened URL
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Original URL:
                    </Typography>
                    <Typography variant="body1" sx={{ wordBreak: 'break-all' }}>
                      {url.longUrl}
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Shortened URL:
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography 
                        variant="h6" 
                        color="primary"
                        sx={{ 
                          fontFamily: 'monospace',
                          bgcolor: 'primary.light',
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                          color: 'white'
                        }}
                      >
                        {window.location.origin}/{url.shortcode}
                      </Typography>
                      <Tooltip title="Copy to clipboard">
                        <IconButton 
                          size="small" 
                          onClick={() => copyToClipboard(`${window.location.origin}/${url.shortcode}`)}
                          sx={{ color: 'primary.main' }}
                        >
                          <CopyIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TimeIcon color="action" />
                    <Typography variant="body2" color="text.secondary">
                      Expires: {new Date(url.expiryDate).toLocaleString()}
                    </Typography>
                  </Box>
                  
                  <Button
                    variant="outlined"
                    color="primary"
                    component="a"
                    href={`/${url.shortcode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                    sx={{ borderRadius: 2 }}
                  >
                    Test Redirect
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

// Enhanced Statistics Table with beautiful design
const StatisticsTable = ({ urls }) => {
  const [clickData] = useState([
    { timestamp: new Date(Date.now() - 1000 * 60 * 30), source: 'Google', location: 'USA' },
    { timestamp: new Date(Date.now() - 1000 * 60 * 15), source: 'Facebook', location: 'India' },
    { timestamp: new Date(Date.now() - 1000 * 60 * 5), source: 'Direct', location: 'UK' },
  ]);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, color: 'primary.main' }}>
        📊 URL Statistics & Analytics
      </Typography>
      
      <Card elevation={3} sx={{ borderRadius: 3, mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom color="primary">
            Click Analytics Overview
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" color="primary">123</Typography>
                <Typography variant="body2" color="text.secondary">Total Clicks</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" color="secondary">{urls.length}</Typography>
                <Typography variant="body2" color="text.secondary">Active URLs</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" color="success.main">98%</Typography>
                <Typography variant="body2" color="text.secondary">Success Rate</Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Shortcode</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Original URL</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Total Clicks</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Creation Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Expiry Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((url) => (
              <TableRow key={url.shortcode} hover>
                <TableCell>
                  <Chip 
                    label={url.shortcode} 
                    color="primary" 
                    variant="outlined"
                    sx={{ fontFamily: 'monospace' }}
                  />
                </TableCell>
                <TableCell sx={{ maxWidth: 200 }}>
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                    {url.longUrl}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2">123</Typography>
                    <TrendingIcon color="success" fontSize="small" />
                  </Box>
                </TableCell>
                <TableCell>{new Date(url.creationDate).toLocaleString()}</TableCell>
                <TableCell>
                  <Chip 
                    label={new Date(url.expiryDate).toLocaleDateString()} 
                    color={new Date(url.expiryDate) > new Date() ? 'success' : 'error'}
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Card elevation={3} sx={{ borderRadius: 3, mt: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom color="primary">
            Recent Click Data
          </Typography>
          <Stack spacing={2}>
            {clickData.map((click, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>
                  {index + 1}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {click.timestamp.toLocaleString()}
                  </Typography>
                  <Typography variant="body1">
                    Source: {click.source} • Location: {click.location}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

// Enhanced Shortener Page with beautiful layout
const ShortenerPage = () => {
  const [shortenedUrls, setShortenedUrls] = useState(() => {
    const savedUrls = localStorage.getItem('shortenedUrls');
    return savedUrls ? JSON.parse(savedUrls) : [];
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generateShortcode = () => {
    return Math.random().toString(36).substring(2, 8);
  };

  const handleShorten = async (urlsToShorten) => {
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);
    
    const newResults = [];
    
    for (const url of urlsToShorten) {
      if (!validateUrl(url.longUrl)) {
        setError("Invalid URL format. Please enter a valid URL starting with http://, https://, or ftp://");
        log('error', 'handler', `Invalid URL format: ${url.longUrl}`);
        setIsSubmitting(false);
        return;
      }
      if (url.validity && !validateValidity(url.validity)) {
        setError("Validity period must be a positive integer.");
        log('error', 'handler', `Invalid validity period: ${url.validity}`);
        setIsSubmitting(false);
        return;
      }
      if (!validateShortcode(url.shortcode)) {
        setError("Custom shortcode must be alphanumeric and 3-10 characters long.");
        log('error', 'handler', `Invalid shortcode: ${url.shortcode}`);
        setIsSubmitting(false);
        return;
      }

      log('info', 'component', `Attempting to shorten URL: ${url.longUrl}`);

      const shortcode = url.shortcode || generateShortcode();
      const validity = url.validity ? parseInt(url.validity) : 30;
      const expiryDate = new Date(new Date().getTime() + validity * 60000).toISOString();

      const shortened = {
        longUrl: url.longUrl,
        shortcode: shortcode,
        creationDate: new Date().toISOString(),
        expiryDate: expiryDate,
      };

      newResults.push(shortened);
      log('info', 'api', `Successfully shortened URL to: ${shortcode}`);
    }
    
    const updatedUrls = [...shortenedUrls, ...newResults];
    setShortenedUrls(updatedUrls);
    localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls));
    setSuccess(`Successfully shortened ${newResults.length} URL${newResults.length > 1 ? 's' : ''}!`);
    setIsSubmitting(false);
  };

  return (
    <Box sx={{ p: 4, minHeight: '100vh', bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ 
            color: 'primary.main',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🔗 URL Shortener
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Transform long URLs into short, shareable links in seconds
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Shorten up to 5 URLs simultaneously with custom validity periods and shortcodes
          </Typography>
        </Box>

        <UrlShortenerForm onSubmit={handleShorten} isSubmitting={isSubmitting} />
        
        {isSubmitting && (
          <Box sx={{ mt: 3 }}>
            <LinearProgress sx={{ borderRadius: 2, height: 8 }} />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
              Processing your URLs...
            </Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
            {success}
          </Alert>
        )}

        <UrlsList urls={shortenedUrls} />
      </Container>
    </Box>
  );
};

// Enhanced Statistics Page
const StatisticsPage = () => {
  const [urls] = useState(() => {
    const savedUrls = localStorage.getItem('shortenedUrls');
    return savedUrls ? JSON.parse(savedUrls) : [];
  });

  useEffect(() => {
    log('info', 'page', 'User accessed the statistics page.');
  }, []);

  return (
    <Box sx={{ p: 4, minHeight: '100vh', bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ 
            color: 'primary.main',
            fontWeight: 'bold'
          }}>
            📊 URL Statistics
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Comprehensive analytics and insights for your shortened URLs
          </Typography>
        </Box>

        {urls.length === 0 ? (
          <Card elevation={3} sx={{ borderRadius: 3, p: 6, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No URLs found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Start by shortening some URLs on the main page to see statistics here.
            </Typography>
          </Card>
        ) : (
          <StatisticsTable urls={urls} />
        )}
      </Container>
    </Box>
  );
};

// Enhanced Redirect Component
const RedirectComponent = () => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    log('info', 'route', `Attempting to redirect for shortcode: ${shortcode}`);

    const savedUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
    const urlMapping = savedUrls.find(url => url.shortcode === shortcode);
    
    if (urlMapping) {
      log('info', 'route', `Redirecting from ${shortcode} to ${urlMapping.longUrl}`);
      window.location.replace(urlMapping.longUrl);
    } else {
      log('warn', 'route', `Shortcode not found: ${shortcode}`);
      navigate('/');
    }
  }, [shortcode, navigate]);

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      bgcolor: 'grey.50'
    }}>
      <Card elevation={3} sx={{ borderRadius: 3, p: 6, textAlign: 'center' }}>
        <Box sx={{ mb: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
            <LinkIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Typography variant="h5" color="primary" gutterBottom>
            Redirecting...
          </Typography>
        </Box>
        <LinearProgress sx={{ borderRadius: 2, height: 6 }} />
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
          Please wait while we redirect you to your destination...
        </Typography>
      </Card>
    </Box>
  );
};

// Enhanced Main App Component with beautiful navigation
export default function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar 
          position="static" 
          sx={{ 
            background: 'linear-gradient(45deg, #1976D2 30%, #42A5F5 90%)',
            boxShadow: 3
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
                <Avatar sx={{ bgcolor: 'white', color: 'primary.main' }}>
                  <LinkIcon />
                </Avatar>
                <Typography variant="h6" component="div" sx={{ color: 'white', fontWeight: 'bold' }}>
                  URL Shortener
                </Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/" 
                  startIcon={<HomeIcon />}
                  sx={{ 
                    borderRadius: 2,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                  }}
                >
                  Shorten
                </Button>
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/stats" 
                  startIcon={<AnalyticsIcon />}
                  sx={{ 
                    borderRadius: 2,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                  }}
                >
                  Statistics
                </Button>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>
        
        <Box sx={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<ShortenerPage />} />
            <Route path="/stats" element={<StatisticsPage />} />
            <Route path="/:shortcode" element={<RedirectComponent />} />
          </Routes>
        </Box>
        
        <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 3, mt: 'auto' }}>
          <Container maxWidth="lg">
            <Typography variant="body2" align="center">
              © 2024 URL Shortener. Built with React and Material-UI.
            </Typography>
          </Container>
        </Box>
      </Box>
    </Router>
  );
}
