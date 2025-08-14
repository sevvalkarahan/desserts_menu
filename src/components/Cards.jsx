import React from 'react'
import DessertCard from './DessertCard'
import data from "../data.json"

function Cards({ AddProduct, removedProductName }) {
    return (
        <div className='w-full h-full relative mt-7 flex flex-wrap gap-7 justify-evenly'>
            {
                data && data.map((item, id) => (
                    <DessertCard AddProduct={AddProduct} removedProductName={removedProductName} key={id} item={item} />
                ))
            }

        </div>
    )
}

export default Cards
