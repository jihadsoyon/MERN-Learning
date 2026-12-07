import { updateUser } from '@/app/lib/actions';
import { getUserbyId } from '@/app/lib/data';
import { Button, Form, Input, Label, TextField } from '@heroui/react';
import React from 'react';

const UserEditPage = async ({ params }) => {
    const { userid } = await params;
    const user = await getUserbyId(userid);
    console.log(user);

    const updateUserWrapper = async(formData) => {
        "use server"
        return updateUser(userid, formData);


    }

    return (
        <div>
            <h2 className='text-center text-5xl font-bold mt-6'>Edit user</h2>

            <div className='w-3/12 mx-auto shadow p-4 rounded'>
                <Form className="flex flex-col gap-4" id="contact-form" action={updateUserWrapper}>
                    <TextField className="w-full" name="userName" type="text" variant="secondary" defaultValue={user?.userName}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" type="email" variant="secondary" defaultValue={user?.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" type="text" variant="secondary" defaultValue={user?.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter your current role" />
                    </TextField>

                    <div className='flex gap-4'>
                        
                            <Button slot="close" variant="secondary">
                                Cancel
                            </Button>
                         
                        <Button form="contact-form" slot="close" type="submit">
                            Save edit
                        </Button></div>

                </Form>
            </div>
        </div>
    );
};

export default UserEditPage;