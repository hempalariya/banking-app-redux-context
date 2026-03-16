import React, { useContext } from 'react'
import Header from '../components/Header'
import Left from '../components/Left'
import Right from '../components/Right'
import { AccountContext } from '../store/AccountContext'

export default function Dashboard() {
  const account = useContext(AccountContext)
  console.log(account)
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
