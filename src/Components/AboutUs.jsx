import React from 'react'
import H1 from '../assets/h1.png'
import { Link } from 'react-router-dom'
const AboutUs = () => {
  return (
    <section className='w-full overflow-hidden py-14 bg-blue-950'>
      <main className='container mt-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
          <div className=''>
            <img src={H1} alt="" className='w-96 h-96 hero' />
          </div>
          <div className='flex justify-center items-start space-y-4 flex-col'>
            <h3 className="font-group"data-aos='fade-up' data-aos-delay='300'>the bast pizza around</h3>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quidem accusantium doloremque ea, fugit delectus aspernatur dolores nulla necessitatibus saepe vitae vero laudantium aliquid alias provident harum.</p>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quidem accusantium doloremque ea, fugit delectus aspernatur dolores nulla necessitatibus saepe vitae vero laudantium aliquid alias provident harum.</p>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='1200'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quidem accusantium doloremque ea, fugit delectus aspernatur dolores nulla necessitatibus saepe vitae vero laudantium aliquid alias provident harum.</p>
            <div>
              <Link to={'/product'} className='order' data-aos='fade-up' data-aos-delay='1500'>order now</Link>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default AboutUs