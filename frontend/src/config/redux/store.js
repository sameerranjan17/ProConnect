import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./reducer/authReducer"
import postReducer from "./reducer/postReducer"
/**
 * STEPS for State Mangement
 * Submit Action
 * Handle action in it's reducer
 * Register Here -> reducer     //this is one time step
 * 
 */

export const store = configureStore({
    reducer: {
        auth: authReducer,
        postReducer: postReducer,
    }
})



