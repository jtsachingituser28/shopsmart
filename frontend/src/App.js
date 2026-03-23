import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';

// ── Luxury Fashion Theme ────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: 'light',
    primary:   { main: '#1a1a2e', light: '#16213e', dark: '#0f0f23' },
    secondary: { main: '#c9a84c', light: '#e8c97e', dark: '#a07c2a' },
    background:{ default: '#faf9f7', paper: '#ffffff' },
    text:      { primary: '#1a1a2e', secondary: '#6b6b7b' },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 900 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
    h3: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h4: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h5: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h6: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    button: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600, letterSpacing: '0.08em' },
  },
  shape: { borderRadius: 2 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          borderRadius: 0,
          padding: '12px 32px',
          fontSize: '0.75rem',
          letterSpacing: '0.12em',
        },
        contained: {
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          color: '#ffffff',
          boxShadow: 'none',
          '&:hover': {
            background: 'linear-gradient(135deg, #c9a84c 0%, #a07c2a 100%)',
            boxShadow: '0 8px 32px rgba(201,168,76,0.3)',
          },
        },
        outlined: {
          borderColor: '#1a1a2e',
          borderWidth: '1.5px',
          '&:hover': {
            borderColor: '#c9a84c',
            color: '#c9a84c',
            borderWidth: '1.5px',
            background: 'transparent',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: 'none',
          border: '1px solid #f0ede8',
          transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
          '&:hover': {
            boxShadow: '0 20px 60px rgba(26,26,46,0.12)',
            transform: 'translateY(-8px)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 0, fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.08em' },
      },
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/products"  element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart"      element={<Cart />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}
