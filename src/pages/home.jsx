
import './home.css'
import image from '../images/bg-waves.png'
import Button from '../components/button'

import { gsap } from "gsap";

const Home = () => {

   
  return (
    <div id="home" className="relative   min-h-screen z-0 bg-cover bg-center">
     <div  style={{backgroundImage:`url(${image})`}} className="absolute inset-0 bg-no-repeat bg-cover bg-center bg-[#022C22] flex items-center justify-between">
    

       <div className='flex sm:flex-col items-center justify-center flex-col  absolute top-[25%] left-[30%] '>
       <h1  style={{lineHeight:"96px"}} className='text-white text-[6rem] tracking-tight mb-8 '>Energizing a <br/> Green Future</h1>
       <p  className='text-white text-xl font-normal'>
        Our commitment to green energy is paving the way for a cleaner, <br /> healthier planet. Join us on a journey towards a future where clean, <br /> renewable energy sources transform the way we power our lives.
       </p>
       <Button content='See our solution' className='bg-[#bef264] border-0 text-[16px] h-[4rem] w-[12rem] text-[#022C22] font-medium mt-6 hover:bg-white'></Button>
      </div> 
   
      
     </div>
    
    </div>
     
    
   
  )
}

export default Home
