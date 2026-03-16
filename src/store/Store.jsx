import React, { useReducer } from 'react'
import { customers } from '../utils/fakeData'

const initialState = {
    isLoggedIn: false,
    bankUsers: customers
}

function reducer(state, action){
    switch(action.type){
        case 'test':
            console.log('test')
    }
}

export default function Store() {
    const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <div>
      
    </div>
  )
}
