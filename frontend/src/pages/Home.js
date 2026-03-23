import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Grid, Container,
  Chip, Skeleton, Divider
} from '@mui/material';
import { ArrowForward, LocalShipping, Verified, Replay } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories } from '../services/api';

// ── Fallback mock data when backend is off ────────────────────────────────────
const MOCK_PRODUCTS = [
  { id:1, name:'Linen Blazer', price:4299, category:'Tops',    stock:10, averageRating:4.5, reviewCount:12 },
  { id:2, name:'Silk Midi Dress', price:5999, category:'Dresses', stock:3, averageRating:4.8, reviewCount:24 },
  { id:3, name:'Cotton Chinos', price:2499, category:'Bottoms',  stock:8, averageRating:4.2, reviewCount:8 },
  { id:4, name:'Cashmere Sweater', price:7499, category:'Tops', stock:5, averageRating:4.9, reviewCount:31 },
  { id:5, name:'Denim Jacket', price:3799, category:'Outerwear',stock:7, averageRating:4.3, reviewCount:15 },
  { id:6, name:'Floral Kurta', price:1899, category:'Ethnic',   stock:12, averageRating:4.6, reviewCount:19 },
  { id:7, name:'Pleated Trousers', price:2999, category:'Bottoms',stock:6, averageRating:4.1, reviewCount:7 },
  { id:8, name:'Polo Shirt', price:1599, category:'Tops',       stock:15, averageRating:4.4, reviewCount:22 },
];

const MOCK_CATS = ['Tops','Dresses','Bottoms','Outerwear','Ethnic'];

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProducts({ limit: 8 }), getCategories()])
      .then(([p, c]) => {
        setProducts(p.data?.content || p.data || []);
        setCategories(c.data || []);
      })
      .catch(() => {
        setProducts(MOCK_PRODUCTS);
        setCategories(MOCK_CATS);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          minHeight: '92vh',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
          display: 'flex', alignItems: 'center',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        {[...Array(3)].map((_, i) => (
          <Box key={i} sx={{
            position: 'absolute',
            width: [400,250,150][i], height: [400,250,150][i],
            borderRadius: '50%',
            border: '1px solid rgba(201,168,76,0.15)',
            top: ['10%','60%','30%'][i], right: ['5%','15%','-5%'][i],
            animation: `pulse ${[8,6,10][i]}s ease-in-out infinite`,
            '@keyframes pulse': {
              '0%,100%': { transform: 'scale(1)', opacity: 0.3 },
              '50%':     { transform: 'scale(1.05)', opacity: 0.6 },
            },
          }} />
        ))}

        {/* Gold accent line */}
        <Box sx={{
          position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
          width: 4, height: '60%', background: 'linear-gradient(to bottom, transparent, #c9a84c, transparent)',
        }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container alignItems="center" spacing={6}>
            <Grid item xs={12} md={6}>
              <Chip
                label="NEW COLLECTION 2026"
                sx={{
                  background: 'rgba(201,168,76,0.15)', color: '#c9a84c',
                  border: '1px solid rgba(201,168,76,0.3)',
                  fontSize: '0.65rem', letterSpacing: '0.15em',
                  borderRadius: 0, mb: 3,
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  color: '#ffffff', fontSize: { xs: '3rem', md: '4.5rem' },
                  lineHeight: 1.1, mb: 3,
                  '& span': { color: '#c9a84c' },
                }}
              >
                Discover<br />Your <span>Style</span><br />Story
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', mb: 5, maxWidth: 420, lineHeight: 1.8 }}>
                Curated fashion for the modern wardrobe. From casual elegance to statement pieces — find what speaks to you.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate('/products')}
                  sx={{ background: 'linear-gradient(135deg, #c9a84c 0%, #a07c2a 100%) !important' }}
                >
                  Shop Collection
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/products')}
                  sx={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', '&:hover': { borderColor: '#c9a84c', color: '#c9a84c' } }}
                >
                  Explore More
                </Button>
              </Box>

              {/* Stats */}
              <Box sx={{ display: 'flex', gap: 5, mt: 6 }}>
                {[['500+','Products'],['50+','Brands'],['4.8★','Rating']].map(([num, label]) => (
                  <Box key={label}>
                    <Typography sx={{ color: '#c9a84c', fontSize: '1.5rem', fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>{num}</Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Hero Image Grid */}
            <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Grid container spacing={2}>
                {[1,2,3,4].map((n, i) => (
                  <Grid item xs={6} key={n}>
                    <Box
                      component="img"
                      src={`https://picsum.photos/seed/hero${n}/300/400`}
                      sx={{
                        width: '100%',
                        height: [220, 280, 280, 220][i],
                        objectFit: 'cover',
                        mt: [0, 4, 0, 4][i],
                        filter: 'brightness(0.85)',
                        transition: 'all 0.4s ease',
                        '&:hover': { filter: 'brightness(1)', transform: 'scale(1.02)' },
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── TRUST BADGES ─────────────────────────────────────────────────── */}
      <Box sx={{ background: '#f5f2ed', py: 3 }}>
        <Container maxWidth="lg">
          <Grid container justifyContent="center" spacing={4}>
            {[
              { icon: <LocalShipping />, text: 'Free Shipping on ₹999+' },
              { icon: <Verified />,      text: '100% Authentic Products' },
              { icon: <Replay />,        text: 'Easy 30-Day Returns' },
            ].map(({ icon, text }) => (
              <Grid item key={text} xs={12} sm={4}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
                  <Box sx={{ color: '#c9a84c' }}>{icon}</Box>
                  <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em', color: '#1a1a2e' }}>
                    {text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h6" sx={{ color: '#c9a84c', fontSize: '0.72rem', letterSpacing: '0.2em', mb: 1 }}>
            BROWSE BY CATEGORY
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
            Shop The Look
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map(cat => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => navigate(`/products?category=${cat}`)}
              sx={{
                px: 3, py: 2.5, fontSize: '0.75rem', fontWeight: 600,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                background: '#fff', border: '1.5px solid #e8e4df',
                cursor: 'pointer', borderRadius: 0,
                '&:hover': { background: '#1a1a2e', color: '#fff', borderColor: '#1a1a2e' },
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </Box>
      </Container>

      <Divider sx={{ mx: 6, borderColor: '#f0ede8' }} />

      {/* ── FEATURED PRODUCTS ─────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }}>
          <Box>
            <Typography variant="h6" sx={{ color: '#c9a84c', fontSize: '0.72rem', letterSpacing: '0.2em', mb: 1 }}>
              HAND PICKED FOR YOU
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Featured Styles
            </Typography>
          </Box>
          <Button variant="outlined" endIcon={<ArrowForward />} onClick={() => navigate('/products')}>
            View All
          </Button>
        </Box>

        <Grid container spacing={3}>
          {loading
            ? [...Array(8)].map((_, i) => (
                <Grid item xs={6} sm={4} md={3} key={i}>
                  <Skeleton variant="rectangular" height={320} />
                  <Skeleton height={30} sx={{ mt: 1 }} />
                  <Skeleton height={20} width="60%" />
                </Grid>
              ))
            : products.map(p => (
                <Grid item xs={6} sm={4} md={3} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))
          }
        </Grid>
      </Container>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <Box sx={{ background: '#1a1a2e', color: '#fff', py: 6, mt: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: '1.5rem', mb: 2 }}>
                Shop<span style={{ color: '#c9a84c' }}>Smart</span>
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                Your destination for curated fashion. Discover styles that define you.
              </Typography>
            </Grid>
            {[
              { title: 'Quick Links', links: ['Home','Collection','Cart'] },
              { title: 'Support',    links: ['Size Guide','Shipping Info','Returns','Contact Us'] },
            ].map(col => (
              <Grid item xs={6} md={2} key={col.title}>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', mb: 2, color: '#c9a84c' }}>
                  {col.title.toUpperCase()}
                </Typography>
                {col.links.map(l => (
                  <Typography key={l} sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem', mb: 1, cursor: 'pointer', '&:hover': { color: '#c9a84c' } }}>
                    {l}
                  </Typography>
                ))}
              </Grid>
            ))}
          </Grid>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mt: 4, mb: 3 }} />
          <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textAlign: 'center' }}>
            © 2026 ShopSmart. Built by Sachin Thiagarajan.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
