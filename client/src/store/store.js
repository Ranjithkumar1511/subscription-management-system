import { configureStore, createSlice } from "@reduxjs/toolkit";
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: true, 
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
    setAuthChecked: (state) => {
      state.loading = false;
    },
  },
});

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState: {
    currentSubscription: null,
    plans: [],
    loading: false,
  },
  reducers: {
    setPlans: (state, action) => {
      state.plans = action.payload;
    },
    setCurrentSubscription: (state, action) => {
      state.currentSubscription = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  loginSuccess,
  logout,
  setAuthChecked,
} = authSlice.actions;

export const {
  setPlans,
  setCurrentSubscription,
  setLoading,
} = subscriptionSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    subscription: subscriptionSlice.reducer,
  },
});
