import React from 'react';
import {
  Container, Grid, Typography, Box, Button,
  IconButton, Divider, Paper, TextField
} from '@mui/material';
import { Add, Remove, Delete, ShoppingBag, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, updateQty, removeFromCart, clearCart, totalPrice, totalItems } = useCart();

  if (cartItems.length === 0) return (
    <Box sx={{ background: '#faf9f7', minHeight: '100vh' }}>
      <Box sx={{ background: '#1a1a2e', py: 6, textAlign: 'center' }}>
        <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '2rem', md: '3rem' } }}>
          Your Bag
        </Typography>
      </Box>
      <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <ShoppingBag sx={{ fontSize: 80, color: '#e0ddd8', mb: 3 }} />
        <Typography variant="h4" sx={{ mb: 2, color: '#1a1a2e' }}>Your bag is empty</Typography>
        <Typography sx={{ color: '#6b6b7b', mb: 5 }}>
          Looks like you haven't added anything to your bag yet.
        </Typography>
        <Button variant="contained" size="large" onClick={() => navigate('/products')} endIcon={<ShoppingBag />}>
          Start Shopping
        </Button>
      </Container>
    </Box>
  );

  const delivery = totalPrice >= 999 ? 0 : 99;
  const total    = totalPrice + delivery;

  return (
    <Box sx={{ background: '#faf9f7', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ background: '#1a1a2e', py: 6, textAlign: 'center' }}>
        <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '2rem', md: '3rem' } }}>
          Your Bag
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.5)', mt: 1 }}>
          {totalItems} item{totalItems > 1 ? 's' : ''}
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Button startIcon={<ArrowBack />} onClick={() => navigate('/products')}
          sx={{ mb: 4, color: '#6b6b7b', fontSize: '0.75rem',
            '&:hover': { color: '#1a1a2e', background: 'transparent' } }}>
          Continue Shopping
        </Button>

        <Grid container spacing={5}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {cartItems.map(item => (
                <Paper
                  key={item.id}
                  elevation={0}
                  sx={{ p: 3, border: '1px solid #f0ede8', borderRadius: 0, background: '#fff' }}
                >
                  <Grid container spacing={2} alignItems="center">
                    {/* Product Image */}
                    <Grid item xs={3} sm={2}>
                      <Box
                        component="img"
                        src={(() => {
                          if (item.imageUrl) return item.imageUrl;
                          const name = (item.name || '').toLowerCase();
                          const cat  = (item.category || '').toLowerCase();
                          if (name.includes('blazer'))          return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=180&fit=crop';
                          if (name.includes('suit')||name.includes('formal')) return 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=150&h=180&fit=crop';
                          if (name.includes('dress')||name.includes('gown')||name.includes('midi')) return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=150&h=180&fit=crop';
                          if (name.includes('maxi')||name.includes('skirt')) return 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=150&h=180&fit=crop';
                          if (name.includes('jeans')) return 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=180&fit=crop';
                          if (name.includes('chino')||name.includes('trouser')||name.includes('pant')||name.includes('pleated')) return 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=150&h=180&fit=crop';
                          if (name.includes('shorts')) return 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=150&h=180&fit=crop';
                          if (name.includes('denim jacket')) return 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=150&h=180&fit=crop';
                          if (name.includes('trench')) return 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=150&h=180&fit=crop';
                          if (name.includes('jacket')||name.includes('coat')) return 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=150&h=180&fit=crop';
                          if (name.includes('hoodie')||name.includes('sweatshirt')) return 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=150&h=180&fit=crop';
                          if (name.includes('sweater')||name.includes('cashmere')||name.includes('knit')) return 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=150&h=180&fit=crop';
                          if (name.includes('polo')) return 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=150&h=180&fit=crop';
                          if (name.includes('crop top')||name.includes('crop')) return 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=150&h=180&fit=crop';
                          if (name.includes('tshirt')||name.includes('t-shirt')||name.includes('tee')||name.includes('graphic')) return 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=150&h=180&fit=crop';
                          if (name.includes('shirt')||name.includes('linen')||name.includes('blouse')) return 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=150&h=180&fit=crop';
                          if (name.includes('kurta')||name.includes('kurti')||name.includes('salwar')) return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=150&h=180&fit=crop';
                          if (name.includes('saree')||name.includes('lehenga')) return 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=150&h=180&fit=crop';
                          if (name.includes('sneaker')||name.includes('shoe')||name.includes('boot')) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=180&fit=crop';
                          if (name.includes('bag')||name.includes('purse')) return 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=150&h=180&fit=crop';
                          if (cat.includes('top'))    return 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=150&h=180&fit=crop';
                          if (cat.includes('dress'))  return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=150&h=180&fit=crop';
                          if (cat.includes('bottom')) return 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=150&h=180&fit=crop';
                          if (cat.includes('outer'))  return 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=150&h=180&fit=crop';
                          if (cat.includes('ethnic')) return 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=150&h=180&fit=crop';
                          if (cat.includes('men'))    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=180&fit=crop';
                          if (cat.includes('women'))  return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=150&h=180&fit=crop';
                          return 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=150&h=180&fit=crop';
                        })()}
                        sx={{ width: '100%', height: 90, objectFit: 'cover' }}
                      />
                    </Grid>

                    {/* Product Info */}
                    <Grid item xs={9} sm={6}>
                      <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 600, fontSize: '1rem', mb: 0.5 }}>
                        {item.name}
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: '#6b6b7b', mb: 1 }}>
                        {item.category}
                      </Typography>
                      <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: '#1a1a2e' }}>
                        ₹{item.price?.toLocaleString()}
                      </Typography>
                    </Grid>

                    {/* Qty Controls */}
                    <Grid item xs={8} sm={3}>
                      <Box sx={{ display: 'flex', alignItems: 'center', border: '1.5px solid #e0ddd8' }}>
                        <IconButton size="small" onClick={() => updateQty(item.id, item.qty - 1)} sx={{ borderRadius: 0 }}>
                          <Remove fontSize="small" />
                        </IconButton>
                        <Typography sx={{ px: 2, py: 0.8, fontSize: '0.85rem', fontWeight: 600, minWidth: 32, textAlign: 'center' }}>
                          {item.qty}
                        </Typography>
                        <IconButton size="small" onClick={() => updateQty(item.id, item.qty + 1)} sx={{ borderRadius: 0 }}>
                          <Add fontSize="small" />
                        </IconButton>
                      </Box>
                    </Grid>

                    {/* Remove + Subtotal */}
                    <Grid item xs={4} sm={1} sx={{ textAlign: 'right' }}>
                      <IconButton onClick={() => removeFromCart(item.id)} sx={{ color: '#e0ddd8', '&:hover': { color: '#e53935' } }}>
                        <Delete fontSize="small" />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Paper>
              ))}
            </Box>

            {/* Clear Cart */}
            <Button
              variant="outlined" size="small" onClick={clearCart}
              sx={{ mt: 3, color: '#6b6b7b', borderColor: '#e0ddd8', fontSize: '0.72rem',
                '&:hover': { borderColor: '#e53935', color: '#e53935' } }}
            >
              Clear Bag
            </Button>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={{ p: 3, border: '1px solid #f0ede8', borderRadius: 0, position: 'sticky', top: 100 }}>
              <Typography variant="h5" sx={{ mb: 3 }}>Order Summary</Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontSize: '0.85rem', color: '#6b6b7b' }}>Subtotal ({totalItems} items)</Typography>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>₹{totalPrice.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontSize: '0.85rem', color: '#6b6b7b' }}>Delivery</Typography>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: delivery === 0 ? '#2e7d32' : '#1a1a2e' }}>
                    {delivery === 0 ? 'FREE' : `₹${delivery}`}
                  </Typography>
                </Box>
                {delivery > 0 && (
                  <Typography sx={{ fontSize: '0.72rem', color: '#c9a84c' }}>
                    Add ₹{(999 - totalPrice).toLocaleString()} more for free delivery
                  </Typography>
                )}
              </Box>

              <Divider sx={{ mb: 3, borderColor: '#f0ede8' }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.1rem' }}>
                  Total
                </Typography>
                <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.1rem', color: '#c9a84c' }}>
                  ₹{total.toLocaleString()}
                </Typography>
              </Box>

              {/* Promo Code */}
              <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                <TextField size="small" placeholder="Promo code"
                  sx={{ flex: 1, '& .MuiOutlinedInput-root': { borderRadius: 0 } }} />
                <Button variant="outlined" sx={{ borderRadius: 0, whiteSpace: 'nowrap', fontSize: '0.72rem' }}>
                  Apply
                </Button>
              </Box>

              <Button fullWidth variant="contained" size="large">
                Proceed to Checkout
              </Button>

              <Typography sx={{ fontSize: '0.72rem', color: '#6b6b7b', textAlign: 'center', mt: 2 }}>
                🔒 Secure checkout powered by ShopSmart
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
