import themeReducer from "./themereducer";
import {combineReducers} from 'redux'


const rootReducer =combineReducers({
    theme: themeReducer
})
export default rootReducer