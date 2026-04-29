import { Separator } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaHeart } from 'react-icons/fa';
import { LuSeparatorHorizontal } from 'react-icons/lu';
import { PiDownloadSimple } from 'react-icons/pi';

const PhotoCard = ({ photo }) => {
    return (
        <div className="card-body bg-base-100 shadow-md border rounded-xl">
  <figure className='relative w-full aspect-square'>
     <Image src={photo.imageUrl}
    fill 
     alt='photo' className=' rounded-xl object-cover' >
     </Image>
     <span className=" absolute right-2 top-2 badge">{photo.category}</span>
  </figure>
    <div>
        <h2 className='font-semibold'>{photo.title}</h2>
    </div>
     <div className='flex gap-5'>
         <div className='flex items-center gap-2'>
        <p> <FaHeart /> </p>
        <p>{photo.likes}</p>
    </div>
   <div className="divider divider-horizontal"></div>

    <div className='flex items-center gap-2'>
        <p> <PiDownloadSimple /> </p>
        <p>{photo.downloads}</p>
    </div>
     </div>
      <Link href={`/all-photo/${photo.id}`}>
      <button className='btn w-full rounded-full '>View</button>
      </Link>
</div>
    );
};

export default PhotoCard; 