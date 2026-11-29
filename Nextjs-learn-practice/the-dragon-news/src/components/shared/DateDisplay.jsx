'use client';

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';

const DateDisplay = () => {
    const [today, setToday] = useState('');

    useEffect(() => {
        setToday(format(new Date(), 'EEEE, MMM dd, yyyy'));
    }, []);

    return <p className='text-gray-600 min-h-[1.5rem]'>{today}</p>;
};

export default DateDisplay;