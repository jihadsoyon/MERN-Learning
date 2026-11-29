"use client"

import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSidebar = () => {

    const handleGoogleSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

        console.log(data);
    }

    const handleGithubSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "github"
        })

        console.log(data);
    }

    return (
        <div className='space-y-3'>
            <h2 className='text-xl font-semibold'>Login with</h2>
            <div className='flex flex-col gap-2'>
                <button className='btn border-blue-500 text-blue-500' onClick={handleGoogleSignIn}>Log in with <FaGoogle /></button>
                <button className='btn' onClick={handleGithubSignIn}>Log in with <FaGithub /></button>
            </div>
        </div>
    );
};

export default RightSidebar;