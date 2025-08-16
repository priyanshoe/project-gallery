import React from 'react'

const Elem = (props) => {
  return (
    <div className='elem' onMouseEnter={props.setOpen} onMouseLeave={props.setClose} >
      <h1>{props.head}</h1>
      <h2>Design & developer</h2>
    </div>
  )
}

export default Elem
