import React from 'react';
import { getUsers } from '../lib/data';
import Userstable from '@/components/Userstable';
import { createUser, deleteuser } from '../lib/actions';
import AddUserModal from '@/components/AddUserModal';

const UsersPage = async() => {
    const users = await getUsers();
    return (
        <div>

            <div className='flex justify-center items-center my-5'>
                <AddUserModal createUserAction={createUser}/>
            </div>
            <Userstable users={users} deleteUserAction={deleteuser}/>
        </div>
    );
};

export default UsersPage;