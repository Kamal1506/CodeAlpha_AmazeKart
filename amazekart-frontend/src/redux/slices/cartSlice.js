import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const response = await api.get('/cart');
  return response.data.data;
});

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity = 1, size, color }) => {
  const response = await api.post('/cart/add', { productId, quantity, size, color });
  return response.data.data;
});

export const updateCartItem = createAsyncThunk('cart/updateCartItem', async ({ productId, quantity }) => {
  const response = await api.put('/cart/update', { productId, quantity });
  return response.data.data;
});

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (productId) => {
  const response = await api.delete(`/cart/remove/${productId}`);
  return response.data.data;
});

export const clearCart = createAsyncThunk('cart/clearCart', async () => {
  const response = await api.delete('/cart/clear');
  return response.data.data;
});

const initialState = {
  items: [],
  totalPrice: 0,
  isLoading: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items || [];
        state.totalPrice = action.payload.totalPrice || 0;
      })
      .addCase(fetchCart.rejected, (state) => {
        state.isLoading = false;
      })
      // Add to Cart
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        toast.success('Added to cart!');
      })
      .addCase(addToCart.rejected, () => {
        toast.error('Failed to add to cart');
      })
      // Update Cart Item
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
      })
      // Remove from Cart
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalPrice = action.payload.totalPrice;
        toast.success('Removed from cart');
      })
      // Clear Cart
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
        state.totalPrice = 0;
        toast.success('Cart cleared');
      });
  },
});

export default cartSlice.reducer;