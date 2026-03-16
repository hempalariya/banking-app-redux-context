import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <h1>Logo</h1>
      <nav>
        <Link className='link-to-login' to='/login'>login</Link>
      </nav>
    </header>
  )
} 
