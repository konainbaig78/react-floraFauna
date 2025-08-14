import React from 'react'
import bg from '../images/bg-waves.png'
import Button from '../components/button'

const Contact = () => {
  return (
    <div
      id="contact"
      className="relative h-auto text-black p-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-white opacity-50"></div>

     
      <div className="relative flex flex-col items-center justify-evenly gap-10 p-10">
        <h1 className="text-7xl text-center font-medium">Contact</h1>
        <p className="text-2xl text-gray-700 text-center">
          We are here to help you make a first move to greener choice.
        </p>

        <form className="flex rounded-2xl shadow-2xl mt-8 p-8 flex-col items-center justify-evenly gap-8 bg-white/90">
          <label className="flex flex-col items-start justify-between font-mono text-lg">
            Name
            <input
              className="hover:border-[#bef264] hover:border-2 rounded-4xl px-4 py-3 w-[448px] shadow focus:outline-lime-500  transition ease-out duration-300 hover:shadow-2xl hover:scale-105"
              type="text"
              name="name"
              id="name"
              placeholder="name"
            />
          </label>

          <label className="flex flex-col items-start justify-between font-mono text-lg">
            Email
            <input
              className="hover:border-[#bef264] hover:border-2 rounded-4xl px-4 py-3 w-[448px] shadow focus:outline-lime-500  transition ease-out duration-300 hover:shadow-2xl hover:scale-105"
              type="email"
              name="email"
              id="email"
              placeholder="email"
            />
          </label>

          <label className="flex flex-col items-start justify-between font-mono text-lg">
            Company (optional)
            <input
              className="hover:border-[#bef264] hover:border-2 rounded-4xl px-4 py-3 w-[448px] shadow focus:outline-lime-500  transition ease-out duration-300 hover:shadow-2xl hover:scale-105"
              type="text"
              name="company"
              id="company"
              placeholder="company "
            />
          </label>
          <Button content='Submit' className='text-center bg-[#022C22] text-xl text-white p-2 w-[448px] h-[53px] hover:text-[#022C22] hover:bg-[#bef264]  transition ease-out duration-300 hover:shadow-2xl hover:scale-105'></Button>
        </form>
      </div>
    </div>
  )
}

export default Contact
