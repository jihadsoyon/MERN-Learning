"use client"

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import logo from "@/assets/logo.png"
import { authClient } from '@/lib/auth-client';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {

    const [isShowPassword, setIsShowPassword] = useState(false);

    const { register, handleSubmit, watch, formState: { errors } } = useForm()

    const handleLoginFunc = async (data) => {
        const { email, password } = data;

        const { data: res, error } = await authClient.signIn.email({
            email: email, // required, The email address of the user.
            password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
            rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
            callbackURL: "/", // An optional URL to redirect to after the user signs in. (optional)
        });

        console.log(res, error);
        if (error) {
            alert(error.message);
        }
        else if (res) {
            alert('Login successful');
        }
    }

    // console.log(watch("email"));

    return (
        <div className='min-h-[70vh] flex justify-center items-center'>
            <div>
                <form onSubmit={handleSubmit(handleLoginFunc)}>
                    <fieldset className="fieldset  bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <Image src={logo} width={200} height={200} alt='Logo' className='mx-auto' loading="eager" />
                        <h2 className='text-2xl text-center my-5 font-bold'>Log in your account</h2>
                        <label className="label">Email</label>
                        <input type="email" className="input" {...register('email', { required: "Email field is required" })} placeholder="Email" />
                        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
                        <label className="label">Password</label>
                        <div className='relative'>
                            <input
                                type={isShowPassword ? "text" : "password"}
                                className="input "
                                {...register('password', { required: "Password field is required" })}
                                placeholder="Password"
                            />
                            <span
                                className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'
                                onClick={() => setIsShowPassword(!isShowPassword)}
                            >
                               {isShowPassword ?<FaEyeSlash /> : <FaEye /> }
                            </span>
                        </div>
                        <span className='absolute right-1 top-1' onClick={() => setIsShowPassword(!isShowPassword)}><FaEye /></span>
                        {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                        <button className="btn btn-neutral mt-4">Login</button>
                        <p>Don't have account. <Link href={`/register`} className='text-blue-400'>Register</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;