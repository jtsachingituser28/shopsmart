import React, { useEffect, useState } from 'react';
import {
  Container, Grid, Typography, Box, Button,
  Rating, Divider, Chip, Skeleton, Avatar, Paper
} from '@mui/material';
import { ShoppingBag, ArrowBack, Star, LocalShipping, Verified } from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getReviews } from '../services/api';
import { useCart } from '../context/CartContext';

const MOCK = {
  id:1, name:'Linen Blazer', price:4299, category:'Tops', stock:5,
  description:'A beautifully crafted linen blazer for the modern wardrobe. Perfect for both formal and casual occasions. Made from 100% premium linen, this blazer offers breathability and style in equal measure.',
  averageRating:4.5, reviewCount:12,
};
const MOCK_REVIEWS = [
  { id:1, userName:'Priya S.', rating:5, comment:'Absolutely love this! Perfect fit and great quality.', createdAt:'2026-01-15' },
  { id:2, userName:'Arjun M.', rating:4, comment:'Great product, fast delivery. Would recommend!', createdAt:'2026-02-01' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [added, setAdded] = useState(false);

  const imgs = [
    ...((() => {
      if (!product) return ['https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&h=700&fit=crop'];
      const name = (product.name || '').toLowerCase();
      const cat  = (product.category || '').toLowerCase();

      const nameMap = [
        { keys: ['blazer'],                   imgs: ['photo-1507003211169-0a1dd7228f2d','photo-1593032465175-481ac7f401a0','photo-1617137968427-85924c800a22'] },
        { keys: ['suit','formal','tuxedo'],    imgs: ['photo-1507679799987-c73779587ccf','photo-1617127365659-c47fa864d8bc','photo-1593030761757-71fae45fa0e7'] },
        { keys: ['dress','gown','midi'],       imgs: ['photo-1515372039744-b8f02a3ae446','photo-1539008835657-9e8e9680c956','photo-1496747611176-843222e1e57c'] },
        { keys: ['maxi'],                      imgs: ['photo-1583496661160-fb5886a0aaaa','photo-1594633312681-425c7b97ccd1','photo-1515886657613-9f3515b0c78f'] },
        { keys: ['skirt'],                     imgs: ['photo-1594633312681-425c7b97ccd1','photo-1515886657613-9f3515b0c78f','photo-1583496661160-fb5886a0aaaa'] },
        { keys: ['jeans','denim pant'],        imgs: ['photo-1542272604-787c3835535d','photo-1624378439575-d8705ad7ae80','photo-1473966968600-fa801b869a1a'] },
        { keys: ['chino','trouser','pleated'], imgs: ['photo-1473966968600-fa801b869a1a','photo-1594938298603-c8148c4b4869','photo-1519748771451-a94c596fad67'] },
        { keys: ['shorts'],                    imgs: ['photo-1591195853828-11db59a44f43','photo-1473966968600-fa801b869a1a','photo-1542272604-787c3835535d'] },
        { keys: ['denim jacket'],              imgs: ['photo-1551537482-f2075a1d41f2','photo-1576871337632-b9aef4c17ab9','photo-1523205771623-e0faa4d2813d'] },
        { keys: ['trench'],                    imgs: ['photo-1548624313-0396c75e4b1a','photo-1539533018257-a5c40f8ffada','photo-1520367745676-4d9b543df3a0'] },
        { keys: ['leather jacket'],            imgs: ['photo-1520367745676-4d9b543df3a0','photo-1551537482-f2075a1d41f2','photo-1523205771623-e0faa4d2813d'] },
        { keys: ['jacket','coat','puffer'],    imgs: ['photo-1576871337632-b9aef4c17ab9','photo-1523205771623-e0faa4d2813d','photo-1551537482-f2075a1d41f2'] },
        { keys: ['hoodie','sweatshirt'],       imgs: ['photo-1556821840-3a63f15732ce','photo-1576566588028-4147f3842f27','photo-1434389677669-e08b4cac3105'] },
        { keys: ['sweater','cashmere','knit'], imgs: ['photo-1434389677669-e08b4cac3105','photo-1576566588028-4147f3842f27','photo-1485518882345-15568b007407'] },
        { keys: ['polo'],                      imgs: ['photo-1586363104862-3a5e2ab60d99','photo-1503341504253-dff4815485f1','photo-1562157873-818bc0726f68'] },
        { keys: ['crop top','crop'],           imgs: ['photo-1503342217505-b0a15ec3261c','photo-1434389677669-e08b4cac3105','photo-1583744946564-b52ac1c389c8'] },
        { keys: ['tshirt','t-shirt','tee','graphic'], imgs: ['photo-1503341504253-dff4815485f1','photo-1562157873-818bc0726f68','photo-1586363104862-3a5e2ab60d99'] },
        { keys: ['shirt','linen','blouse'],    imgs: ['photo-1593032465175-481ac7f401a0','photo-1507003211169-0a1dd7228f2d','photo-1617137968427-85924c800a22'] },
        { keys: ['kurta','kurti','salwar'],    imgs: ['photo-1583391733956-3750e0ff4e8b','photo-1617627143750-d86bc21e42bb','photo-1610030469983-98e550d6193c'] },
        { keys: ['saree','sari'],              imgs: ['photo-1617627143750-d86bc21e42bb','photo-1610030469983-98e550d6193c','photo-1583391733956-3750e0ff4e8b'] },
        { keys: ['lehenga'],                   imgs: ['photo-1610030469983-98e550d6193c','photo-1617627143750-d86bc21e42bb','photo-1583391733956-3750e0ff4e8b'] },
        { keys: ['sneaker','shoe','boot'],     imgs: ['photo-1542291026-7eec264c27ff','photo-1608256246200-53e635b5b65f','photo-1543163521-1bf539c55dd2'] },
        { keys: ['bag','purse','tote'],        imgs: ['photo-1548036328-c9fa89d128fa','photo-1548036328-c9fa89d128fa','photo-1548036328-c9fa89d128fa'] },
        { keys: ['watch'],                     imgs: ['photo-1523275335684-37898b6baf30','photo-1523275335684-37898b6baf30','photo-1523275335684-37898b6baf30'] },
      ];

      for (const entry of nameMap) {
        if (entry.keys.some(k => name.includes(k))) {
          return entry.imgs.map(p => `https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
        }
      }

      // Category fallbacks
      if (cat.includes('top'))    return ['photo-1586363104862-3a5e2ab60d99','photo-1503341504253-dff4815485f1','photo-1562157873-818bc0726f68'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('dress'))  return ['photo-1515372039744-b8f02a3ae446','photo-1539008835657-9e8e9680c956','photo-1496747611176-843222e1e57c'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('bottom')) return ['photo-1473966968600-fa801b869a1a','photo-1594938298603-c8148c4b4869','photo-1542272604-787c3835535d'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('outer'))  return ['photo-1551537482-f2075a1d41f2','photo-1576871337632-b9aef4c17ab9','photo-1548624313-0396c75e4b1a'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('ethnic')) return ['photo-1583391733956-3750e0ff4e8b','photo-1617627143750-d86bc21e42bb','photo-1610030469983-98e550d6193c'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('men'))    return ['photo-1507003211169-0a1dd7228f2d','photo-1593032465175-481ac7f401a0','photo-1507679799987-c73779587ccf'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
      if (cat.includes('women'))  return ['photo-1515372039744-b8f02a3ae446','photo-1539008835657-9e8e9680c956','photo-1503342217505-b0a15ec3261c'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);

      return ['photo-1489987707025-afc232f7ea0f','photo-1445205170230-053b83016050','photo-1490481651871-ab68de25d43d'].map(p=>`https://images.unsplash.com/${p}?w=600&h=700&fit=crop`);
    })()),
  ];

  useEffect(() => {
    Promise.all([getProductById(id), getReviews(id)])
      .then(([p, r]) => { setProduct(p.data); setReviews(r.data || []); })
      .catch(() => { setProduct({ ...MOCK, id: parseInt(id) }); setReviews(MOCK_REVIEWS); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Grid container spacing={6}>
        <Grid item xs={12} md={6}><Skeleton variant="rectangular" height={600} /></Grid>
        <Grid item xs={12} md={6}>
          <Skeleton height={50} /><Skeleton height={30} width="60%" />
          <Skeleton height={80} sx={{ mt: 3 }} /><Skeleton height={60} sx={{ mt: 3 }} />
        </Grid>
      </Grid>
    </Container>
  );

  return (
    <Box sx={{ background: '#faf9f7', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Back */}
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)}
          sx={{ mb: 4, color: '#6b6b7b', fontSize: '0.75rem', letterSpacing: '0.08em',
            '&:hover': { color: '#1a1a2e', background: 'transparent' } }}>
          Back to Collection
        </Button>

        <Grid container spacing={6}>
          {/* Image Gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Main Image */}
              <Box
                component="img"
                src={imgs[selectedImg]}
                sx={{
                  width: '100%', height: 580, objectFit: 'cover',
                  mb: 2, transition: 'all 0.3s ease',
                }}
              />
              {/* Thumbnails */}
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                {imgs.map((img, i) => (
                  <Box
                    key={i}
                    component="img"
                    src={img}
                    onClick={() => setSelectedImg(i)}
                    sx={{
                      width: 80, height: 90, objectFit: 'cover',
                      cursor: 'pointer',
                      border: selectedImg === i ? '2px solid #1a1a2e' : '2px solid transparent',
                      opacity: selectedImg === i ? 1 : 0.6,
                      transition: 'all 0.2s ease',
                      '&:hover': { opacity: 1 },
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Chip
              label={product.category}
              sx={{ background: '#f0ede8', color: '#6b6b7b', borderRadius: 0,
                fontSize: '0.65rem', letterSpacing: '0.1em', mb: 2 }}
            />

            <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, mb: 1.5, lineHeight: 1.2 }}>
              {product.name}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Rating value={product.averageRating || 0} precision={0.1} readOnly size="small"
                sx={{ color: '#c9a84c' }} />
              <Typography sx={{ fontSize: '0.8rem', color: '#6b6b7b' }}>
                {product.averageRating?.toFixed(1)} ({product.reviewCount || 0} reviews)
              </Typography>
            </Box>

            <Divider sx={{ mb: 3, borderColor: '#f0ede8' }} />

            {/* Price */}
            <Typography
              sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem',
                fontWeight: 700, color: '#1a1a2e', mb: 3 }}
            >
              ₹{product.price?.toLocaleString()}
            </Typography>

            {/* Description */}
            <Typography sx={{ color: '#6b6b7b', lineHeight: 1.9, mb: 4, fontSize: '0.9rem' }}>
              {product.description || 'Premium quality clothing crafted for comfort and style. Perfect addition to your wardrobe.'}
            </Typography>

            {/* Stock */}
            <Box sx={{ mb: 3 }}>
              {product.stock > 5
                ? <Chip label="IN STOCK" sx={{ background: '#e8f5e9', color: '#2e7d32', borderRadius: 0, fontSize: '0.65rem', fontWeight: 700 }} />
                : product.stock > 0
                  ? <Chip label={`ONLY ${product.stock} LEFT`} sx={{ background: '#fff3e0', color: '#e65100', borderRadius: 0, fontSize: '0.65rem', fontWeight: 700 }} />
                  : <Chip label="OUT OF STOCK" sx={{ background: '#ffebee', color: '#c62828', borderRadius: 0, fontSize: '0.65rem', fontWeight: 700 }} />
              }
            </Box>

            {/* Add to Cart */}
            <Button
              fullWidth variant="contained" size="large"
              startIcon={<ShoppingBag />}
              disabled={product.stock === 0}
              onClick={handleAdd}
              sx={{
                py: 2, fontSize: '0.8rem',
                background: added
                  ? 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%) !important'
                  : undefined,
              }}
            >
              {added ? 'ADDED TO BAG ✓' : 'ADD TO BAG'}
            </Button>

            {/* Trust signals */}
            <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { icon: <LocalShipping fontSize="small" />, text: 'Free delivery on orders above ₹999' },
                { icon: <Verified fontSize="small" />, text: '100% authentic product guaranteed' },
                { icon: <Star fontSize="small" />, text: 'Easy 30-day returns & exchanges' },
              ].map(({ icon, text }) => (
                <Box key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ color: '#c9a84c' }}>{icon}</Box>
                  <Typography sx={{ fontSize: '0.8rem', color: '#6b6b7b' }}>{text}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Reviews */}
        {reviews.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Divider sx={{ mb: 5, borderColor: '#f0ede8' }} />
            <Typography variant="h4" sx={{ mb: 4 }}>Customer Reviews</Typography>
            <Grid container spacing={3}>
              {reviews.map(r => (
                <Grid item xs={12} md={6} key={r.id}>
                  <Paper elevation={0} sx={{ p: 3, border: '1px solid #f0ede8', borderRadius: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar sx={{ background: '#1a1a2e', width: 36, height: 36, fontSize: '0.8rem' }}>
                        {r.userName?.[0]}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.userName}</Typography>
                        <Typography sx={{ fontSize: '0.72rem', color: '#6b6b7b' }}>{r.createdAt}</Typography>
                      </Box>
                      <Rating value={r.rating} readOnly size="small" sx={{ color: '#c9a84c', ml: 'auto' }} />
                    </Box>
                    <Typography sx={{ fontSize: '0.85rem', color: '#6b6b7b', lineHeight: 1.7 }}>
                      {r.comment}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
}
