import PhotoCard from '@/components/PhotoCard';
import React from 'react';

const AllPhotoPage = async() => {
    const res = await fetch('https://nixgen-conceptual-7.vercel.app/data.json')
    const photos = await res.json();



    return (
        <div>
          <h2 className='text-2xl font-bold m-4'>All Photos</h2>

         <div className='grid grid-cols-4 gap-5'>
            {photos.map(photo => (
           <PhotoCard key={photo.id} photo={photo} />
             ))}
          </div>
        </div>
    );
};

export default AllPhotoPage; 