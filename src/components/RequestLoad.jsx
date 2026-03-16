import React from 'react'
import Input from './Input'

export default function RequestLoad() {
  return (
    <form>
      <Input type={'text'} placeholder={'loan amount'}/>
      <Input type={'text'} placeholder={'loan purpose'}/>
      <button>request loan</button>
    </form>
  )
}
