import { configureStore } from '@reduxjs/toolkit';
import { themeReducer } from './slices/themeSlice.ts';
import { adsReducer } from './slices/ads/adsSlice';
import { adDetailsReducer } from './slices/adDetails/adDetailsSlice.ts';
import { navigationReducer } from './slices/navigation/navigationSlice';
import { statsReducer } from '@store/slices/stats/statsSlice.ts';
import { moderatorReducer } from '@store/slices/moderatorSlice/moderatorSlice.ts';

export const store = configureStore({
  reducer: {
    ads: adsReducer,
    adDetails: adDetailsReducer,
    stats: statsReducer,
    moderator: moderatorReducer,
    theme: themeReducer,
    navigation: navigationReducer,
  },
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
