import { getUserbyId } from '@/app/lib/data';
import React from 'react';

const UserDetailsPage = async({params}) => {
    const {userid} = await params;
    const user = await getUserbyId(userid);
    console.log(user);

    return (
        <div>
            <h2>userDetails: {user.userName}</h2>
        </div>
    );
};

export default UserDetailsPage;