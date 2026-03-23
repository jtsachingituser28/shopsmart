import React, { useEffect, useState, useCallback } from 'react';
import {
  Container, Grid, Typography, Box, Select, MenuItem,
  FormControl, InputLabel, Slider, Button, Chip,
  Skeleton, Pagination, Drawer, IconButton, Divider
} from '@mui/material';
import { FilterList, Close } from '@mui/icons-material';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories } from '../services/api';

const MOCK_PRODUCTS = [
  { id:1,  name:'Linen Blazer',       price:4299, category:'Tops',     stock:10, averageRating:4.5, reviewCount:12 },
  { id:2,  name:'Silk Midi Dress',    price:5999, category:'Dresses',  stock:3,  averageRating:4.8, reviewCount:24 },
  { id:3,  name:'Cotton Chinos',      price:2499, category:'Bottoms',  stock:8,  averageRating:4.2, reviewCount:8  },
  { id:4,  name:'Cashmere Sweater',   price:7499, category:'Tops',     stock:5,  averageRating:4.9, reviewCount:31 },
  { id:5,  name:'Denim Jacket',       price:3799, category:'Outerwear',stock:7,  averageRating:4.3, reviewCount:15 },
  { id:6,  name:'Floral Kurta',       price:1899, category:'Ethnic',   stock:12, averageRating:4.6, reviewCount:19 },
  { id:7,  name:'Pleated Trousers',   price:2999, category:'Bottoms',  stock:6,  averageRating:4.1, reviewCount:7  },
  { id:8,  name:'Polo Shirt',         price:1599, category:'Tops',     stock:15, averageRating:4.4, reviewCount:22 },
  { id:9,  name:'Maxi Skirt',         price:2199, category:'Dresses',  stock:9,  averageRating:4.0, reviewCount:5  },
  { id:10, name:'Trench Coat',        price:8999, category:'Outerwear',stock:4,  averageRating:4.7, reviewCount:18 },
  { id:11, name:'Crop Top',           price:999,  category:'Tops',     stock:20, averageRating:4.3, reviewCount:14 },
  { id:12, name:'Formal Suit',        price:12999,category:'Outerwear',stock:3,  averageRating:4.9, reviewCount:9  },
];
const MOCK_CATS = ['Tops','Dresses','Bottoms','Outerwear','Ethnic'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    sort:     'newest',
    priceMin: 0,
    priceMax: 15000,
    page:     1,
    search:   searchParams.get('search') || '',
  });

  const load = useCallback(() => {
    setLoading(true);
    getProducts({
      category: filters.category || undefined,
      sort:     filters.sort,
      minPrice: filters.priceMin,
      maxPrice: filters.priceMax,
      page:     filters.page - 1,
      size:     12,
      search:   filters.search || undefined,
    })
      .then(res => {
        const data = res.data;
        setProducts(data.content || data || []);
        setTotalPages(data.totalPages || 1);
      })
      .catch(() => {
        let filtered = MOCK_PRODUCTS;
        if (filters.category) filtered = filtered.filter(p => p.category === filters.category);
        if (filters.search)   filtered = filtered.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
        filtered = filtered.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);
        if (filters.sort === 'price_asc')  filtered.sort((a,b) => a.price - b.price);
        if (filters.sort === 'price_desc') filtered.sort((a,b) => b.price - a.price);
        if (filters.sort === 'rating')     filtered.sort((a,b) => b.averageRating - a.averageRating);
        setProducts(filtered);
        setTotalPages(1);
      })
      .finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    getCategories().then(r => setCategories(r.data || [])).catch(() => setCategories(MOCK_CATS));
  }, []);

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val, page: 1 }));

  const FilterPanel = () => (
    <Box sx={{ width: { xs: 280, md: '100%' }, p: { xs: 3, md: 0 } }}>
      <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.1rem', mb: 3 }}>
        Filters
      </Typography>

      {/* Category */}
      <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', mb: 1.5, color: '#6b6b7b' }}>
        CATEGORY
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        <Chip
          label="All"
          onClick={() => updateFilter('category', '')}
          sx={{
            borderRadius: 0, fontSize: '0.72rem', fontWeight: 600,
            background: !filters.category ? '#1a1a2e' : 'transparent',
            color: !filters.category ? '#fff' : '#1a1a2e',
            border: '1.5px solid',
            borderColor: !filters.category ? '#1a1a2e' : '#e0ddd8',
            cursor: 'pointer',
          }}
        />
        {categories.map(cat => (
          <Chip
            key={cat} label={cat}
            onClick={() => updateFilter('category', cat)}
            sx={{
              borderRadius: 0, fontSize: '0.72rem', fontWeight: 600,
              background: filters.category === cat ? '#1a1a2e' : 'transparent',
              color: filters.category === cat ? '#fff' : '#1a1a2e',
              border: '1.5px solid',
              borderColor: filters.category === cat ? '#1a1a2e' : '#e0ddd8',
              cursor: 'pointer',
            }}
          />
        ))}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Price Range */}
      <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', mb: 1, color: '#6b6b7b' }}>
        PRICE RANGE
      </Typography>
      <Box sx={{ px: 1 }}>
        <Slider
          value={[filters.priceMin, filters.priceMax]}
          onChange={(_, v) => { updateFilter('priceMin', v[0]); updateFilter('priceMax', v[1]); }}
          min={0} max={15000} step={500}
          sx={{ color: '#c9a84c' }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '0.78rem', color: '#6b6b7b' }}>₹{filters.priceMin.toLocaleString()}</Typography>
          <Typography sx={{ fontSize: '0.78rem', color: '#6b6b7b' }}>₹{filters.priceMax.toLocaleString()}</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Button fullWidth variant="contained" onClick={() => { load(); setFilterOpen(false); }} sx={{ mt: 1 }}>
        Apply Filters
      </Button>
    </Box>
  );

  return (
    <Box sx={{ background: '#faf9f7', minHeight: '100vh' }}>
      {/* Page Header */}
      <Box sx={{ background: '#1a1a2e', py: 6, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ color: '#c9a84c', fontSize: '0.72rem', letterSpacing: '0.2em', mb: 1 }}>
          SHOPSMART
        </Typography>
        <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '2rem', md: '3rem' } }}>
          {filters.search ? `"${filters.search}"` : filters.category || 'All Products'}
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.5)', mt: 1, fontSize: '0.85rem' }}>
          {loading ? '...' : `${products.length} items found`}
        </Typography>
      </Box>

      <Container maxWidth="xl" sx={{ py: 5 }}>
        <Grid container spacing={4}>

          {/* Sidebar Filters — Desktop */}
          <Grid item md={2.5} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box sx={{ position: 'sticky', top: 90 }}>
              <FilterPanel />
            </Box>
          </Grid>

          {/* Products Grid */}
          <Grid item xs={12} md={9.5}>
            {/* Toolbar */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <IconButton
                onClick={() => setFilterOpen(true)}
                sx={{ display: { md: 'none' }, border: '1.5px solid #e0ddd8', borderRadius: 0, px: 2 }}
              >
                <FilterList sx={{ mr: 1 }} />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Filters</Typography>
              </IconButton>

              <FormControl size="small" sx={{ minWidth: 180, ml: 'auto' }}>
                <InputLabel sx={{ fontSize: '0.8rem' }}>Sort By</InputLabel>
                <Select
                  value={filters.sort}
                  label="Sort By"
                  onChange={e => updateFilter('sort', e.target.value)}
                  sx={{ borderRadius: 0, fontSize: '0.8rem' }}
                >
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="price_asc">Price: Low to High</MenuItem>
                  <MenuItem value="price_desc">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Top Rated</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Grid container spacing={2.5}>
              {loading
                ? [...Array(12)].map((_, i) => (
                    <Grid item xs={6} sm={4} lg={3} key={i}>
                      <Skeleton variant="rectangular" height={300} />
                      <Skeleton height={28} sx={{ mt: 1 }} />
                      <Skeleton height={20} width="50%" />
                    </Grid>
                  ))
                : products.map(p => (
                    <Grid item xs={6} sm={4} lg={3} key={p.id}>
                      <ProductCard product={p} />
                    </Grid>
                  ))
              }
            </Grid>

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={filters.page}
                  onChange={(_, p) => updateFilter('page', p)}
                  sx={{
                    '& .MuiPaginationItem-root': { borderRadius: 0 },
                    '& .Mui-selected': { background: '#1a1a2e !important', color: '#fff' },
                  }}
                />
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer anchor="left" open={filterOpen} onClose={() => setFilterOpen(false)}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={() => setFilterOpen(false)}><Close /></IconButton>
        </Box>
        <FilterPanel />
      </Drawer>
    </Box>
  );
}
