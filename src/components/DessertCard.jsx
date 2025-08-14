import React from 'react'
import CardButton from './CardButton';



const DessertCard = ({ item, AddProduct, removedProductName }) => {

    const { name, category, price } = item

    return (
        <div className='relative mt-7 flex'>
            <div className='w-[200px] h-[300px] relative shadow-xl'>
                <div className='h-[150px] w-[200px] rounded-[10px]'>
                    <img className='w-full h-full object-contain' title={name} src={item.image.desktop} />
                </div>
                <CardButton name={name} price={price} AddProduct={AddProduct} removedProductName={removedProductName} />
                <div className='mt-[5px] pl-3'>
                    <br />
                    <span className='text-gray'>
                        {category}
                    </span>
                    <br />
                    <h1 className='text-[15px] font-bold'>
                        {name}
                    </h1>
                    <br />
                    <span className='text-[15px] font-bold text-[#C35836]'>
                        ${price}
                    </span>

                </div>
            </div>
        </div>
    )
}

export default DessertCard
