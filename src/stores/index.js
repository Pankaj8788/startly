// redux/reducers/index.js
import { combineReducers } from 'redux';
import partnerReducer from './partnerReducer';

const rootReducer = combineReducers({
  partner: partnerReducer,
  // add other reducers here
});

const store = configureStore({
  reducer: rootReducer,
  // middleware: [thunkMiddleware], // add other middleware here
})

// export default rootReducer
export {store} 