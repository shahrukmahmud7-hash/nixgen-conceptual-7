import React from 'react';
import PhotoCard from './PhotoCard';

const TopGenerate = async() => {

  const res = await fetch('https://nixgen-conceptual-7.vercel.app/data.json')
  const photos = await res.json(); 
   const topPhotos = photos.slice(0,8)

    return (
        <div>
            <h1 className='text-2xl font-bold my-6'>Top Generations</h1>

            <div className='grid grid-cols-4 gap-5'>
                {topPhotos.map(photo => <PhotoCard key={photo.id} photo={photo}  ></PhotoCard> 
            )}
            </div>
        </div>
    );
};

export default TopGenerate; 