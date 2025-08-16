import React, { useState } from 'react'
import Elem from '../components/Elem'
import '../App.css'
import Box from '../components/box/Box'

const elemdata = [

  {

    title: "C2 Montreal",

    src: "c2montreal.png",

    color: "#000000"

  },

  {

    title: "Office Studio",

    src: "officestudio.png",

    color: "#8C8C8C"

  },

  {

    title: "Locomotive",

    src: "locomotive.png",

    color: "#EFE8D3"

  },

  {

    title: "Silencio",

    src: "silencio.png",

    color: "#706D63"

  }

]

const Page = () => {

  const [modal, setModal] = useState({active:false, num:0})
  return (
      <div className='container'>
        {
          elemdata.map( (elem, i)=> (
            <Elem 
            key={i}
            head={elem.title}
            setOpen={() => setModal({active:true, num:i})}
            setClose={() => setModal({active:false, num:0})}
            />
          ))
        }
        <Box value={modal} />
      </div>
  )
}

export default Page
