import { createContext, useReducer } from "react";
export const AccountContext = createContext()

const initialState = {
    isLogin: false
}

function reducer(state, action){
    switch(action.type){
        case "LOGIN":
            return {...state, isLogin: true}
        case "LOGOUT":
            return {...state, isLogin: false}
        default:
            return state
    }
}   

export function AccountProvider({children}){
    const [state, dispatch] = useReducer(reducer, initialState)
    return (
        <AccountContext.Provider value={{state, dispatch}}>
            {children}
        </AccountContext.Provider>
    )
}

// export const useAccountContext = () => {
//     const context = useContext(AccountContext)
//     if (!context) {
//         throw new Error("useAccountContext must be used within an AccountProvider")
//     }
//     return context      
//     }