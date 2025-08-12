
import './home.css'
import image from '../images/bg-waves.png'
import Button from '../components/button'
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Home = () => {
  const heroRef = useRef();
  const textRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate heading
    tl.from(heroRef.current, {
      y: 80,
     
      duration: 2,
    delay:2
    })
    // Animate paragraph
    .from(textRef.current, {
      y: 30,
      duration: 2,
      delay:2,

  }); // starts before heading finishes
  }, []);
  return (
    <div className="relative  min-h-screen z-0 bg-cover bg-center">
     <div  style={{backgroundImage:`url(${image})`}} className="absolute inset-0 bg-no-repeat bg-cover bg-center bg-[#022C22] flex items-center justify-between">
    

       <div className='flex items-center justify-center flex-col  absolute top-[25%] left-[30%] '>
       <h1  ref={heroRef} style={{lineHeight:"96px"}} className='text-white text-[6rem] tracking-tight mb-8 '>Energizing a <br/> Green Future</h1>
       <p  ref={textRef} className='text-white text-xl font-medium'>
        Our commitment to green energy is paving the way for a cleaner, <br /> healthier planet. Join us on a journey towards a future where clean, <br /> renewable energy sources transform the way we power our lives.
       </p>
       <Button content='See our solution' className='bg-[#bef264] border-0 text-[16px] h-[4rem] w-[12rem] text-[#022C22] font-medium mt-6 hover:bg-white'></Button>
      </div> 
   
      
     </div>
    
    </div>
     
    
   
  )
}

export default Home
