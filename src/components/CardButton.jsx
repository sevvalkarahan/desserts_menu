import React, { useState, useEffect } from 'react';
import { MdAddShoppingCart } from "react-icons/md";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";

function CardButton({ name, price, AddProduct, removedProductName }) {
    const [count, setCount] = useState(0);

    useEffect(() => {

        if (count > 0) {
            const productDetails = {
                p_name: name,
                number: count,
                p_price: price,
                total_price: count * price
            };
            AddProduct(productDetails);


            console.log(productDetails);
        }



    }, [count, price]);

    useEffect(() => {
        if (removedProductName === name) {
            setCount(0);
        }
    }, [removedProductName, name]);

    const increment = () => {
        setCount(currentCount => currentCount + 1);
    };

    const decrement = () => {
        setCount(currentCount => (currentCount > 0 ? currentCount - 1 : 0));
    };

    if (count === 0) {
        return (
            <div className='absolute top-[130px] left-[35px] bg-white rounded-2xl text-black shadow-xl'>
                <button onClick={increment} className='w-32 h-9 flex items-center justify-evenly cursor-pointer'>
                    <MdAddShoppingCart className="text-[#C35836]" />
                    <span className='font-bold text-[14px] text-[#54504D]'>Add to Cart</span>
                </button>
            </div>
        );
    }

    return (
        <div className='absolute top-[130px] left-[35px] bg-white rounded-2xl text-black shadow-xl'>
            <div className='w-32 h-9 flex items-center justify-around cursor-pointer text-[18px] bg-[#C35836] rounded-2xl text-white'>
                <button onClick={decrement}><CiCircleMinus className='text-[22px]' /></button>
                <span>{count}</span>
                <button onClick={increment}><CiCirclePlus className='text-[22px]' /></button>
            </div>
        </div>
    );
}

export default CardButton;
