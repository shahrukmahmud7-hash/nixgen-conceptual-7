import Image from 'next/image';
import React from 'react';
import { FaHeart } from 'react-icons/fa';
import { PiDownloadSimple } from 'react-icons/pi';

const PhotoDetailsPage = async({ params }) => {
  const {id} = await params;

  const res = await fetch('https://nixgen-conceptual-7.vercel.app/data.json')
  const photos = await res.json();
  const photo = photos.find(p=> p.id == id)
    return (
        <div className="grid md:grid-cols-2 gap-8 m-10">
  
  {/* Image */}
  <div className="relative w-full h-[500px]">
    <Image
      src={photo.imageUrl}
      fill
      className="object-cover rounded-xl"
      alt={photo.title}
    />
  </div>

  {/* Info */}
  <div className="space-y-4">
    <h1 className="text-3xl font-bold">{photo.title}</h1>

    <div className="flex gap-2">
      <span className="badge badge-primary">{photo.category}</span>
      <span className="badge badge-outline">{photo.model}</span>
    </div>

    <div className="flex gap-5">
      <div className="flex items-center gap-2">
         <p> <FaHeart /> </p> {photo.likes}
      </div>
      <div className="flex items-center gap-2">
        <p> <PiDownloadSimple /> </p> {photo.downloads}
      </div>
    </div>

    <p className="text-sm text-gray-500">
      Resolution: {photo.resolution}
    </p>
  </div>
</div>
    );
};

export default PhotoDetailsPage; 