import React, { useState, useMemo } from 'react'
import { FaRegTimesCircle } from "react-icons/fa";


const Cart = ({ product, RemoveProduct, onOrderConfirm }) => {

    const orderTotal = useMemo(() => {
        return product.reduce((total, item) => total + item.total_price, 0);
    }, [product]);

    return (
        <div className='w-full h-auto p-2 flex flex-col bg-white'>
            <h1 className='font-bold text-2xl text-[#C35836]'>Your Cart ({product.length})</h1>

            {product.length === 0 ? (
                <>
                    <div className='mt-5 flex justify-center'>
                        <img className='w-[80%] h-auto object-contain' title='empty' src="/assets/images/illustration-empty-cart.svg" />
                    </div>
                    <span className='pl-2 text-gray-500'>Your added items will appear here</span>
                </>
            ) : (
                <div className='mt-4 flex flex-col gap-3'>
                    {product.map((item, index) => (
                        <div key={index} className='flex flex-col '>
                            <div className='flex flex-col w-full border-b pb-1'>
                                <p className='font-semibold'>{item.p_name}</p>
                                <div className='flex justify-between w-full'>
                                    <div className='flex'>
                                        <span className='text-[#C35836] ml-2'>x{item.number}</span>
                                        <div className='text-gray-400 font-bold ml-4 text-sm'>
                                            ${item.price}
                                        </div>
                                        <div className='text-gray-400 font-bold ml-4 text-sm'>
                                            ${item.total_price.toFixed(2)}
                                        </div>
                                    </div>
                                    <FaRegTimesCircle onClick={() => RemoveProduct(item.p_name)} className='text-gray-400 cursor-pointer' />
                                </div>

                            </div>

                        </div>
                    ))}
                    <div className='flex justify-between p-2 mt-4 pt-4'>
                        <span className='font-semibold text-gray-700'>Order Total</span>
                        <span className='font-bold text-xl text-[#C35836]'>${orderTotal.toFixed(2)}</span>
                    </div>

                    <button
                        onClick={onOrderConfirm}
                        className='w-full mt-4 bg-[#C35836] text-white py-3 rounded-lg font-semibold hover:bg-[#A04628] transition-colors'
                    >
                        Confirm Order
                    </button>
                </div>
            )}

        </div>
    )
}

export default Cart

