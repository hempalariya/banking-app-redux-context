import React from 'react'
import Header from '../components/Header'
import Left from '../components/Left'
import Right from '../components/Right'

export default function Dashboard() {
  return (
    <div>
      <Header/>
      <main>
        <Left/>
        <Right/>
      </main>
    </div>
  )
}
