import React from 'react'
import Input from '../components/Input'

export default function FundTransfer() {
  return (
    <form>
      <Input type={'text'} placeholder={'transfer to'}/>
      <Input type={'text'} placeholder={'ammount'}/>
      <Input type={'password'} placeholder={'transfer to'}/>
      <button>Transfer</button>
    </form>
  )
}
