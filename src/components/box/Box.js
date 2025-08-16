import React, { useRef, useEffect} from 'react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { imageData } from './imageData'

const scaleAnimation = {

    initial: {scale: 0, x:"-50%", y:"-50%"},

    enter: {scale: 1, x:"-50%", y:"-50%", transition: {duration: 0.4, ease: [0.76, 0, 0.24, 1]}},

    closed: {scale: 0, x:"-50%", y:"-50%", transition: {duration: 0.4, ease: [0.32, 0, 0.67, 0]}}

}



  const Box = (props) => {
      
      const box_main = useRef(null);
      useEffect( () => {
          //Move Container
          let xMoveContainer = gsap.quickTo(box_main.current, "left", {duration: 0.8, ease: "power3"})
          let yMoveContainer = gsap.quickTo(box_main.current, "top", {duration: 0.8, ease: "power3"})
      
          window.addEventListener('mousemove', (e) => {
            const { pageX, pageY } = e;
            xMoveContainer(pageX -250)
            yMoveContainer(pageY -170)
          })
        }, [])
      




    const { active , num } = props.value

    return (
        <motion.div className='box_main'
        ref={box_main}
    variants={scaleAnimation} 
    initial="initial" 
    animate={active ? "enter" : "closed"}
    >
        <div className='slider' style={{top : num * -100 + '%'}} >
            {
                imageData.map( (elem, i) => (
                    <div className='image_container' style={{backgroundColor : elem.color}} key={i} >
                        <img src={elem.imgsrc} alt='images' />
                    </div>
                ))
            }
        </div>
    </motion.div>
  )
}

export default Box
