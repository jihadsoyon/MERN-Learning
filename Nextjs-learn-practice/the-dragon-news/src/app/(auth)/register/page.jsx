"use client"

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import logo from "@/assets/logo.png"
import { authClient } from '@/lib/auth-client';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {
    const [isShowPassword, setIsShowPassword] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm()

    const handleRegisterFunc = async (data) => {
        console.log(data);
        const { email, name, photo, password } = data;

        const { data: res, error } = await authClient.signUp.email({
            name: name, // required, The name of the user.
            email: email, // required, The email address of the user.
            password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
            image: photo, // An optional profile image of the user.
            callbackURL: "/", // An optional URL to redirect to after the user signs up.
        });
        console.log(res, error);
        if (error) {
            alert(error.message);
        }
        else if (res) {
            alert('Signup successful');
        }
    }



    return (
        <div className='min-h-[70vh] flex justify-center items-center'>
            <div>
                <form onSubmit={handleSubmit(handleRegisterFunc)}>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <Image src={logo} width={200} height={200} alt='Logo' className='mx-auto' loading="eager" />
                        <h2 className='text-2xl text-center my-5 font-bold'>Register your account</h2>
                        <label className="label">Name</label>
                        <input type="text" className="input" {...register('name', { required: "Name field is required" })} placeholder="Name" />
                        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
                        <label className="label">Photo url</label>
                        <input type="text" className="input" {...register('photo', { required: "Photo url is required" })} placeholder="photo url" />
                        {errors.photo && <p className='text-red-500'>{errors.photo.message}</p>}
                        <label className="label">Email</label>
                        <input type="email" className="input" {...register('email', { required: "Email field is required" })} placeholder="Email" />
                        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
                        <label className="label">Password</label>
                        <div className='relative'>
                            <input type={isShowPassword ? "text" : "password"} className="input" {...register('password', { required: "Password field is required" })} placeholder="Password" />
                            <span
                                className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'
                                onClick={() => setIsShowPassword(!isShowPassword)}
                            >
                                {isShowPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>
                        {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
                        <button className="btn btn-neutral mt-4">Register</button>
                        <p>Have account. <Link href={`/login`} className='text-blue-400'>Login</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;