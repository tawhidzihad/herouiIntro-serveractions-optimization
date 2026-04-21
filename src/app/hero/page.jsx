import { Button } from '@heroui/react';
import React from 'react';

const HeroPage = () => {
    return (
        <div className='flex justify-center items-center h-90 flex-col'>
            <h1>Hero Page</h1>

            <Button variant='outline' className="text-white">Hero Button</Button>

        </div>
    );
};

export default HeroPage;