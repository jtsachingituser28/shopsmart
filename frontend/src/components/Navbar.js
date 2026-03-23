import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Badge,
  Box, InputBase, Drawer, List, ListItem, ListItemText,
  useScrollTrigger, Slide
} from '@mui/material';
import { ShoppingBag, Search, Menu, Close, Diamond } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return <Slide appear={false} direction="down" in={!trigger}>{children}</Slide>;
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home',       path: '/' },
    { label: 'Collection', path: '/products' },
    { label: 'Cart',       path: '/cart' },
  ];

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQ.trim()) {
      navigate(`/products?search=${searchQ}`);
      setSearchOpen(false);
      setSearchQ('');
    }
  };

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          sx={{
            background: scrolled
              ? 'rgba(250,249,247,0.95)'
              : 'rgba(250,249,247,1)',
            backdropFilter: 'blur(20px)',
            boxShadow: scrolled ? '0 1px 20px rgba(26,26,46,0.08)' : 'none',
            borderBottom: '1px solid #f0ede8',
            transition: 'all 0.3s ease',
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', py: 1, px: { xs: 2, md: 6 } }}>

            {/* Mobile Menu */}
            <IconButton sx={{ display: { md: 'none' }, color: '#1a1a2e' }} onClick={() => setDrawerOpen(true)}>
              <Menu />
            </IconButton>

            {/* Logo */}
            <Box
              onClick={() => navigate('/')}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
            >
              <Diamond sx={{ color: '#c9a84c', fontSize: 22 }} />
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                  color: '#1a1a2e',
                  letterSpacing: '-0.02em',
                }}
              >
                Shop<span style={{ color: '#c9a84c' }}>Smart</span>
              </Typography>
            </Box>

            {/* Desktop Nav */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
              {navLinks.map(link => (
                <Typography
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: location.pathname === link.path ? '#c9a84c' : '#1a1a2e',
                    borderBottom: location.pathname === link.path ? '1.5px solid #c9a84c' : '1.5px solid transparent',
                    pb: 0.5,
                    transition: 'all 0.2s ease',
                    '&:hover': { color: '#c9a84c', borderBottomColor: '#c9a84c' },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>

            {/* Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {searchOpen ? (
                <Box sx={{
                  display: 'flex', alignItems: 'center',
                  border: '1.5px solid #1a1a2e',
                  px: 2, py: 0.5,
                  animation: 'fadeIn 0.2s ease',
                }}>
                  <InputBase
                    autoFocus
                    placeholder="Search styles..."
                    value={searchQ}
                    onChange={e => setSearchQ(e.target.value)}
                    onKeyDown={handleSearch}
                    sx={{ fontSize: '0.85rem', width: 200 }}
                  />
                  <IconButton size="small" onClick={() => setSearchOpen(false)}>
                    <Close fontSize="small" />
                  </IconButton>
                </Box>
              ) : (
                <IconButton onClick={() => setSearchOpen(true)} sx={{ color: '#1a1a2e' }}>
                  <Search />
                </IconButton>
              )}
              <IconButton onClick={() => navigate('/cart')} sx={{ color: '#1a1a2e' }}>
                <Badge badgeContent={totalItems} color="secondary">
                  <ShoppingBag />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
            <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: '1.3rem' }}>
              Shop<span style={{ color: '#c9a84c' }}>Smart</span>
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)}><Close /></IconButton>
          </Box>
          <List>
            {navLinks.map(link => (
              <ListItem
                key={link.path}
                onClick={() => { navigate(link.path); setDrawerOpen(false); }}
                sx={{ cursor: 'pointer', py: 2, borderBottom: '1px solid #f0ede8' }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontSize: '0.8rem', fontWeight: 600,
                    letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: location.pathname === link.path ? '#c9a84c' : '#1a1a2e',
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Spacer for fixed navbar */}
      <Toolbar sx={{ mb: 1 }} />
    </>
  );
}
