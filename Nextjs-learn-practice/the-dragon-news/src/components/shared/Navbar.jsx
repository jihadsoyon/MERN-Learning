"use client";
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from "@/assets/user.png"
import Navlink from './Navlink';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {
    const { data: session, isPending } = authClient.useSession()
    const user = session?.user;
    // console.log(user);

    return (
        <div className='flex justify-between items-center container mx-auto my-5'>
            <div></div>
            <ul className='flex justify-between gap-3 text-gray-400'>
                <li><Navlink href="/">Home</Navlink></li>
                <li><Navlink href="/about-us">About</Navlink></li>
                <li><Navlink href="/career" className="text-red-100 font-semibold">Career</Navlink></li>
            </ul>
            {isPending ? <span className="loading loading-infinity loading-md"></span> : user ? (<div className='flex justify-between items-center gap-3'>
                <p>Hello, {user?.name}</p>
                <Image src={user?.image || userAvatar} width={30} height={30} alt='user avatar' className='rounded-4xl' />
                <button className='btn bg-gray-900 text-white'><Link href="/login" onClick={async()=> await authClient.signOut()
}>Logout</Link></button>
            </div>) : (
                <button className='btn bg-gray-900 text-white'><Link href="/login">Login</Link></button>
            )}
        </div>
    );
};

export default Navbar;