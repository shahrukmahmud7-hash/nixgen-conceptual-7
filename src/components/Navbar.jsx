import Image from 'next/image';
import React from 'react';
import logoImage from '../../public/logo.png' 
import Link from 'next/link';

const Navbar = () => {

const links = (
  <>
    <li><Link href='/'>Home</Link></li>
    <li><Link href='/all-photo'>All-Photo</Link></li>
    <li><Link href='/pricing'>Pricing</Link></li>
    <li><Link href='/profile'>Profile</Link></li>
  </>
);


    return (
        <div className='navbar bg-base-100 shadow-sm'> 
        <div className=" w-full max-w-7xl mx-auto flex items-center justify-between">
  <div className="navbar-start">
    <div className="">
      <div>
       
      </div>
      <ul>
       
      </ul>
    </div>
   <Image src={logoImage}
   height={40} 
   width={40} alt='logo' 
   ></Image>
   <div className='flex gap-2'>
     <h2 className=' font-bold text-2xl text-black'>Pxgen.</h2>
   </div>
  </div>

  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>

  <div className="navbar-end gap-4 ">
   <Link href='/signup'>
   <button>SignUp</button>
   </Link>
   <Link href='signin'>
   <button>SignIn</button>
   </Link>
  </div>
</div>
</div>
    );
};

export default Navbar; 