import React from 'react'
import FundTransfer from './FundTransfer'
import RequestLoad from './RequestLoad'
import PayLoan from './PayLoan'

export default function Right() {
  return (
    <div className='right'>
      <FundTransfer />
      <RequestLoad />
      <PayLoan/>
    </div>
  )
}
