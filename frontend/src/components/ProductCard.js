import React, { useState } from 'react';
import {
  Card, CardMedia, CardContent, Typography,
  Box, Chip, IconButton, Snackbar, Alert
} from '@mui/material';
import { ShoppingBag, Favorite, FavoriteBorder, Star } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [wished, setWished] = useState(false);
  const [snack, setSnack] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setSnack(true);
  };

  // Map images by product name keywords first, then category
  const getProductImage = (product) => {
    if (product.imageUrl) return product.imageUrl;

    const name = (product.name || '').toLowerCase();

    // ── Name-based matching ───────────────────────────────────────────────────
    if (name.includes('blazer'))         return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop';
    if (name.includes('suit'))           return 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop';
    if (name.includes('formal'))         return 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop';
    if (name.includes('tuxedo'))         return 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&h=500&fit=crop';
    if (name.includes('dress'))          return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop';
    if (name.includes('gown'))           return 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop';
    if (name.includes('midi'))           return 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop';
    if (name.includes('maxi'))           return 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=500&fit=crop';
    if (name.includes('mini'))           return 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop';
    if (name.includes('skirt'))          return 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop';
    if (name.includes('jeans') || name.includes('denim pant')) return 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop';
    if (name.includes('chino'))          return 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop';
    if (name.includes('trouser') || name.includes('pant') || name.includes('pleated')) return 'https://images.unsplash.com/photo-1594938298603-c8148c4b4869?w=400&h=500&fit=crop';
    if (name.includes('shorts'))         return 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=400&h=500&fit=crop';
    if (name.includes('legging'))        return 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop';
    if (name.includes('sweatpant') || name.includes('jogger')) return 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=500&fit=crop';
    if (name.includes('denim jacket'))   return 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&h=500&fit=crop';
    if (name.includes('trench'))         return 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&h=500&fit=crop';
    if (name.includes('leather jacket')) return 'https://images.unsplash.com/photo-1520367745676-4d9b543df3a0?w=400&h=500&fit=crop';
    if (name.includes('puffer') || name.includes('parka')) return 'https://images.unsplash.com/photo-1539533018257-a5c40f8ffada?w=400&h=500&fit=crop';
    if (name.includes('windbreaker'))    return 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=400&h=500&fit=crop';
    if (name.includes('jacket') || name.includes('coat')) return 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&h=500&fit=crop';
    if (name.includes('hoodie') || name.includes('sweatshirt')) return 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=500&fit=crop';
    if (name.includes('sweater') || name.includes('cashmere') || name.includes('knit')) return 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop';
    if (name.includes('polo'))           return 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&h=500&fit=crop';
    if (name.includes('crop top') || name.includes('crop')) return 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=500&fit=crop';
    if (name.includes('tank') || name.includes('camisole')) return 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=400&h=500&fit=crop';
    if (name.includes('t-shirt') || name.includes('tshirt') || name.includes('tee')) return 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=500&fit=crop';
    if (name.includes('shirt') || name.includes('linen')) return 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=400&h=500&fit=crop';
    if (name.includes('blouse'))         return 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop';
    if (name.includes('top'))            return 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop';
    if (name.includes('kurta') || name.includes('kurti')) return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop';
    if (name.includes('saree') || name.includes('sari')) return 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=500&fit=crop';
    if (name.includes('lehenga'))        return 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop';
    if (name.includes('salwar') || name.includes('churidar')) return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop';
    if (name.includes('sherwani') || name.includes('dhoti')) return 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop';
    if (name.includes('sneaker') || name.includes('shoe')) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop';
    if (name.includes('boot'))           return 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=500&fit=crop';
    if (name.includes('sandal') || name.includes('heel')) return 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop';
    if (name.includes('bag') || name.includes('purse') || name.includes('tote')) return 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop';
    if (name.includes('belt'))           return 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400&h=500&fit=crop';
    if (name.includes('watch'))          return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop';
    if (name.includes('scarf') || name.includes('stole')) return 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=500&fit=crop';
    if (name.includes('hat') || name.includes('cap'))    return 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&h=500&fit=crop';
    if (name.includes('sunglasses') || name.includes('glass')) return 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop';
    if (name.includes('tracksuit') || name.includes('sportswear')) return 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&h=500&fit=crop';
    if (name.includes('swimwear') || name.includes('bikini')) return 'https://images.unsplash.com/photo-1570976447640-ac859083963f?w=400&h=500&fit=crop';
    if (name.includes('pajama') || name.includes('nightwear')) return 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop';

    // ── Category-based fallback ───────────────────────────────────────────────
    const cat = (product.category || '').toLowerCase();
    if (cat.includes('top') || cat === 'tops')         return 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&h=500&fit=crop';
    if (cat.includes('dress'))                          return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop';
    if (cat.includes('bottom') || cat.includes('pant')) return 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop';
    if (cat.includes('outer') || cat.includes('jacket')) return 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&h=500&fit=crop';
    if (cat.includes('ethnic') || cat.includes('traditional')) return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop';
    if (cat.includes('men'))   return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop';
    if (cat.includes('women')) return 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop';
    if (cat.includes('kids') || cat.includes('child')) return 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&h=500&fit=crop';
    if (cat.includes('sport') || cat.includes('active')) return 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&h=500&fit=crop';
    if (cat.includes('access') || cat.includes('jewel')) return 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop';
    if (cat.includes('footwear') || cat.includes('shoe')) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop';

    // ── Default fallback ──────────────────────────────────────────────────────
    return 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=500&fit=crop';
  };

  const imgUrl = getProductImage(product);

  return (
    <>
      <Card
        onClick={() => navigate(`/products/${product.id}`)}
        sx={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', background: '#fff' }}
      >
        {/* Wishlist Button */}
        <IconButton
          onClick={e => { e.stopPropagation(); setWished(!wished); }}
          sx={{
            position: 'absolute', top: 12, right: 12, zIndex: 2,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(4px)',
            width: 36, height: 36,
            '&:hover': { background: '#fff' },
          }}
        >
          {wished
            ? <Favorite sx={{ fontSize: 18, color: '#e53935' }} />
            : <FavoriteBorder sx={{ fontSize: 18, color: '#1a1a2e' }} />
          }
        </IconButton>

        {/* Category Badge */}
        {product.category && (
          <Chip
            label={product.category}
            size="small"
            sx={{
              position: 'absolute', top: 12, left: 12, zIndex: 2,
              background: '#1a1a2e', color: '#fff',
              fontSize: '0.62rem', letterSpacing: '0.08em',
            }}
          />
        )}

        {/* Product Image */}
        <Box sx={{ position: 'relative', overflow: 'hidden', height: 320 }}>
          <CardMedia
            component="img"
            image={imgUrl}
            alt={product.name}
            sx={{
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)',
              '&:hover': { transform: 'scale(1.08)' },
            }}
          />
          {/* Add to Cart Overlay */}
          <Box
            onClick={handleAddToCart}
            sx={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(to top, rgba(26,26,46,0.95) 0%, transparent 100%)',
              p: 2,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 1,
              opacity: 0,
              transition: 'opacity 0.3s ease',
              cursor: 'pointer',
              '&:hover': { opacity: 1 },
              '.MuiCard-root:hover &': { opacity: 1 },
            }}
          >
            <ShoppingBag sx={{ color: '#c9a84c', fontSize: 18 }} />
            <Typography sx={{ color: '#fff', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em' }}>
              ADD TO BAG
            </Typography>
          </Box>
        </Box>

        {/* Product Info */}
        <CardContent sx={{ p: 2 }}>
          <Typography
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600, fontSize: '1rem',
              color: '#1a1a2e', mb: 0.5,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}
          >
            {product.name}
          </Typography>

          {/* Rating */}
          {product.averageRating > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
              <Star sx={{ fontSize: 14, color: '#c9a84c' }} />
              <Typography sx={{ fontSize: '0.75rem', color: '#6b6b7b', fontWeight: 500 }}>
                {product.averageRating?.toFixed(1)} ({product.reviewCount || 0})
              </Typography>
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700, fontSize: '1.1rem', color: '#1a1a2e',
              }}
            >
              ₹{product.price?.toLocaleString()}
            </Typography>
            {product.stock <= 5 && product.stock > 0 && (
              <Typography sx={{ fontSize: '0.65rem', color: '#e53935', fontWeight: 600, letterSpacing: '0.05em' }}>
                ONLY {product.stock} LEFT
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>

      <Snackbar open={snack} autoHideDuration={2000} onClose={() => setSnack(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" sx={{ borderRadius: 0 }}>Added to bag!</Alert>
      </Snackbar>
    </>
  );
}
