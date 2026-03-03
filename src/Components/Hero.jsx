import React from 'react'
import H1 from '../assets/h1.png'
const Hero = () => {
  return (
    <section className='w-full overflow-hidden py-14 bg-black'>
      <main className='mt-12 container'>
        {/* hero */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* hero-left-text */}
          <div className='flex justify-center flex-col items-start space-y-4'>
            <h3 className="font-hero" data-aos='fade-up' data-aos-delay='300'>authentiv <span className='text-yellow-600'>pizzas</span> <br /> timeless flavors</h3>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus reprehenderit cumque laborum facilis, architecto in, iusto maiores dicta provident laboriosam quae expedita ducimus! Libero cupiditate harum commodi laborum eveniet quis amet vero aliquam quibusdam iste? Pariatur ab aperiam sunt, architecto dolorem commodi ad, animi dolorum nobis maxime quos voluptates molestias excepturi rerum quaerat veniam tempora accusamus eveniet. Fugit quisquam vero laudantium et sequi totam magni, ipsa iure sed recusandae.</p>
            <div data-aos='fade-up' data-aos-delay='900'>
              <button className='btn'>read more</button>
            </div>
          </div>
          {/* hero-right-img */}
          <div data-aos='fade-up' data-aos-delay='600'>
            <img src={H1} alt="" className='w-full h-48 md:w-[390px] md:h-[390px] lg:w-[490px] lg:h-[490px] hero cursor-not-allowed'/>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Hero