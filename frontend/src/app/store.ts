import { configureStore } from '@reduxjs/toolkit'
import aiReducer from '../features/complaint/ai-slice';
import complaintReducer from '../features/complaint/complaint-slice';

export const store = configureStore({
    reducer: {
        ai: aiReducer,
        complaint: complaintReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store