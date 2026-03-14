import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async () => {
  const response = await api.get('/user/wishlist');
  return response.data.data;
});

export const addToWishlist = createAsyncThunk('wishlist/addToWishlist', async (productId) => {
  const response = await api.post('/user/wishlist/add', { productId });
  return response.data.data;
});

export const removeFromWishlist = createAsyncThunk('wishlist/removeFromWishlist', async (productId) => {
  const response = await api.delete(`/user/wishlist/remove/${productId}`);
  return response.data.data;
});

const initialState = {
  items: [],
  isLoading: false,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchWishlist.rejected, (state) => {
        state.isLoading = false;
      })
      // Add to Wishlist
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
        toast.success('Added to wishlist!');
      })
      // Remove from Wishlist
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
        toast.success('Removed from wishlist');
      });
  },
});

export default wishlistSlice.reducer;