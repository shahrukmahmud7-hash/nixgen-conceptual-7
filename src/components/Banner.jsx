import React from 'react';
import bannerImage from '../../public/nature-sunset.avif'
import Image from 'next/image';

const Banner = () => {
    return (
      <div className='container mx-auto relative'>
       <Image 
         src={bannerImage} 
         width={1000} 
         height={1000} 
         className="hero min-h-[70vh] rounded-lg" 
         alt='ai-photo'
      />

       <div className='absolute inset-0 flex justify-center items-center'>

       <div className='text-left space-y-6'>
       <h2 className='font-bold text-7xl text-white'>
        Turn Ideas into Stunning <br/> 
        AI Art
      </h2>
      <p className='text-2xl font-semibold text-gray-300'>
        Generate high-quality images from simple text prompts.
      </p>

      <div className='flex gap-6'>
        <button className="btn text-white bg-gradient-to-r from-green-500
         via-emerald-500 to-red-400 border-none rounded-full">
          Generate Now
        </button>

        <button className='btn btn-outline 
          btn-secondary text-white rounded-full'>
          View Pricing
        </button>
      </div>

    </div>

  </div>

</div>
    );
};

export default Banner;