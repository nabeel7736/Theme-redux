

const intialstate ='light'

export default function themeReducer(state= intialstate, action ){
    switch (action.type){
        case 'set theme':
            return action.payload;
            default:
                return state
    }
}




