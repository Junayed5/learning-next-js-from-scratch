import React from 'react';

const CatchAllRoutesPage = async ({params}: {params: Promise<{productId: string, slug: string[]}>}) => {
    console.log(await params)
    return (
        <div>
            <h1 className='text-5xl mx-auto'>Catch All Routes Page in take all of things</h1>
        </div>
    );
};

export default CatchAllRoutesPage;