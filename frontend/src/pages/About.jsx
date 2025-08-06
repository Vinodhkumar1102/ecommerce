import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={"US"} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt='' />
        <div className='flex flex-col justify-center gap-6 ms:w-2/4 text-gray-600'>
          <p>Founded with a passion for fashion and a vision to redefine everyday wear, our mission is simple: to empower individuals through thoughtfully designed, high-quality apparel that feels as good as it looks. We believe that fashion should be accessible, inclusive, and inspiring — and every product we create is a reflection of that belief.</p>
          <p>From timeless basics to trend-forward pieces, our collections are crafted to elevate your wardrobe while staying true to your personal style. We focus on premium fabrics, ethical craftsmanship, and attention to detail — because you deserve nothing less</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>From timeless basics to trend-forward pieces, our collections are crafted to elevate your wardrobe while staying true to your personal style. We focus on premium fabrics, ethical craftsmanship, and attention to detail — because you deserve nothing less</p>
        </div>
      </div>
      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance</b>
          <p>At the heart of our brand lies an unwavering commitment to quality assurance. Every product we offer goes through meticulous checks to ensure it meets the highest standards of craftsmanship, durability, and performance. From sourcing premium materials to rigorous testing protocols, we leave no room for compromise. Our quality assurance process is designed to deliver consistency, reliability, and customer satisfaction—ensuring that every item you receive reflects our promise of excellence.

          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience</b>
          <p>At the heart of our service is a commitment to convenience. We understand that your time is valuable, which is why we’ve designed every aspect of our platform to be seamless and user-friendly. Whether you’re browsing on your phone or shopping from your desktop, our mobile-optimized website ensures a smooth and effortless experience. With fast and reliable delivery, easy return and exchange options, and secure checkout, we remove the hassles so you can focus on what matters most. Plus, our responsive customer support is always ready to assist, making your shopping journey simple, stress-free, and satisfying.



          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service</b>
          <p>We believe that exceptional customer service is the foundation of a trustworthy brand. Our dedicated support team is here to ensure your experience is smooth, responsive, and personal. From product inquiries to post-purchase assistance, we prioritize your needs with prompt, respectful, and helpful communication. We don’t just solve problems—we build relationships. Whether it’s through live chat, email, or phone support, our goal is to exceed your expectations and make every interaction with us positive and memorable.



          </p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About
