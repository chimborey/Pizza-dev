import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import R1 from '../assets/r1.jpg'
import R2 from '../assets/r2.jpg'
import R3 from '../assets/r3.webp'
import R4 from '../assets/r4.jpg'
import R5 from '../assets/r5.webp'
import R6 from '../assets/r6.jpg'

const ReviewsUs = () => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 5000,
    slidesToShow: 3,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: false,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 345,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ]
  };
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container' data-aos='fade-up' data-aso-dealy='600'>
        <Slider {...settings}>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R1} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R2} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R3} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R4} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R5} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R6} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R6} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
          {/* slick01 */}
          <div className='w-full overflow-hidden px-4 py-4 flex flex-col items-start space-y-5 bg-white rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
            <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem magnam iste odio eius eos sint impedit facilis pariatur voluptatibus a! Dolores, reprehenderit eligendi. Autem dolor cumque porro voluptatem sint minus dolores atque, aliquam excepturi explicabo sequi quod, suscipit beatae, molestiae id eos exercitationem voluptatibus? Eligendi delectus quas enim aspernatur!</p>
            <div className='flex justify-center items-center mx-auto space-x-4'>
              <img src={R6} alt="" className='w-12 h-12 rounded-full hover:scale-95 duration-300 transition-all' />
              <span className='span-group'>sophai azura</span>
            </div>
          </div>
        </Slider>
      </main>
    </section>
  )
}

export default ReviewsUs