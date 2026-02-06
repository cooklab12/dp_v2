import { createTheme, ThemeOptions } from '@mui/material/styles';

// Modern enterprise theme - Professional Blue
const themeOptions: ThemeOptions = {
  palette: {
    // Primary - Enterprise blue
    primary: {
      main: '#2563eb', // Blue-600
      light: '#3b82f6', // Blue-500
      dark: '#1d4ed8', // Blue-700
      contrastText: '#ffffff',
    },
    // Secondary - Deep blue accent
    secondary: {
      main: '#0891b2', // Cyan-700
      light: '#06b6d4', // Cyan-600
      dark: '#0e7490', // Cyan-800
      contrastText: '#ffffff',
    },
    // Backgrounds - Clean whites/grays
    background: {
      default: '#fafbfc', // Very light gray
      paper: '#ffffff',
    },
    // Text colors - High contrast
    text: {
      primary: '#0c1222', // Nearly black
      secondary: '#475569', // Slate-600
      disabled: '#94a3b8', // Slate-400
    },
    // Status colors - Modern palette
    success: {
      main: '#059669', // Emerald-600
      light: '#10b981',
      dark: '#047857',
    },
    warning: {
      main: '#d97706', // Amber-600
      light: '#f59e0b',
      dark: '#b45309',
    },
    error: {
      main: '#dc2626', // Red-600
      light: '#ef4444',
      dark: '#b91c1c',
    },
    info: {
      main: '#0284c7', // Sky-600
      light: '#0ea5e9',
      dark: '#0369a1',
    },
    // Divider color
    divider: '#e2e8f0', // Slate-200
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", "Arial", sans-serif',
    fontSize: 14,
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle1: {
      fontWeight: 500,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    subtitle2: {
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    body1: {
      fontWeight: 400,
      fontSize: '0.9375rem',
      lineHeight: 1.6,
    },
    body2: {
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
    caption: {
      fontWeight: 500,
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    // Card component - Enhanced shadows
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid #e2e8f0',
          '&:hover': {
            boxShadow: '0 12px 24px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.08)',
            borderColor: '#2563eb',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    // Button component - Standard
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          padding: '10px 20px',
          letterSpacing: '0.02em',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(37, 99, 235, 0.4)',
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)',
          },
        },
      },
    },
    // Chip component - Standard
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          fontSize: '0.75rem',
          height: 26,
        },
        filled: {
          borderRadius: 8,
        },
        outlined: {
          borderRadius: 8,
          borderWidth: 2,
        },
      },
    },
    // TextField component - More prominent
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            borderWidth: 2,
            '&:hover': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#3b82f6',
              },
            },
            '&.Mui-focused': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#2563eb',
                borderWidth: 2,
              },
            },
          },
        },
      },
    },
    // Tabs component - Bolder
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 52,
        },
        indicator: {
          height: 4,
          borderRadius: '4px 4px 0 0',
          background: 'linear-gradient(90deg, #2563eb, #3b82f6)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          minHeight: 52,
          letterSpacing: '0.01em',
          color: '#64748b',
          '&.Mui-selected': {
            color: '#2563eb',
          },
        },
      },
    },
    // AppBar component - Enhanced
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          borderBottom: 'none',
          background: 'linear-gradient(90deg, #ffffff 0%, #f8fafc 100%)',
        },
      },
    },
    // Drawer component - Cleaner
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid #e2e8f0',
          boxShadow: '4px 0 24px rgba(0,0,0,0.08)',
        },
      },
    },
    // ListItemButton component - Standard selection
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          margin: '4px 12px',
          padding: '10px 16px',
          fontWeight: 500,
          '&.Mui-selected': {
            background: 'linear-gradient(90deg, rgba(37, 99, 235, 0.12) 0%, rgba(37, 99, 235, 0.08) 100%)',
            color: '#2563eb',
            '&:hover': {
              background: 'linear-gradient(90deg, rgba(37, 99, 235, 0.16) 0%, rgba(37, 99, 235, 0.12) 100%)',
            },
          },
        },
      },
    },
    // IconButton component
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
          },
        },
      },
    },
    // Paper component
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 16,
          borderWidth: 1,
          borderColor: '#e2e8f0',
        },
      },
    },
  },
};

const theme = createTheme(themeOptions);

// Add global styles for crisp rendering on high-DPI displays
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    * {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }
    /* Fix blurry canvas/SVG rendering */
    canvas, svg {
      shape-rendering: crispEdges;
    }
    /* Prevent sub-pixel antialiasing issues */
    .MuiTypography-root {
      text-rendering: optimizeLegibility;
    }
  `;
  document.head.appendChild(style);
}

export default theme;
