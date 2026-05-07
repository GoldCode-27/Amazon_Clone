import React from 'react'
import numerial from 'numeral'
const Currencyformat = ({amount}) => {
    const formatamount = numerial(amount).format('$0,0.00')
  return (
    <div>{formatamount}</div>
  )

}
export default Currencyformat
