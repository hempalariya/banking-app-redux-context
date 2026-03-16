import React from 'react'

export default function Input({type, placeholder, name, onChange, value}) {
  return (
    <input name={name} value = {value} type={type} placeholder={placeholder} onChange={onChange}/>
    
  )
}
