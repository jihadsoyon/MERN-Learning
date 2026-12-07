import React from 'react';
import { getUsers } from '../lib/data';
import Userstable from '@/components/Userstable';

const UsersPage = async() => {
    const users = await getUsers();
    return (
        <div>
            <h2>User Management: {users.length}</h2>
            <Userstable users={users}/>
        </div>
    );
};

export default UsersPage;