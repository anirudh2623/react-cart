import React from 'react'
import { macbookImg, shoesImg } from '../assets/Images';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

const Home = () => {


    const productList = [
        {
        name: 'MacBook',
        price: 1600,
        imgSrc: macbookImg,
        id: 'macbook-apple'
        },

        {
        name: 'Shoes',
        price: 170,
        imgSrc: shoesImg,
        id: 'blk-shoesid'
        },
    ]

    const dispatch = useDispatch()

    const addToCartHandler = (options)=>{
        console.log(options);  
        
        dispatch({
            type: 'addToCart', 
            payload : options
        })

        dispatch({
            type : 'calculatePrice'
        })

        toast.success("Added to Cart")
    }


    return (
        <div className='home'>
            {
                productList.map(i =>(
                    <ProductCard key={i.id} 
                        imgSrc={i.imgSrc}
                        name={i.name}
                        price={i.price}
                        id={i.id}
                        handler={addToCartHandler}
                    />
                ))
            }
        </div>
    )
};

const ProductCard = ({ name, id, price, handler, imgSrc }) => (
    <div className="productCart">
        <img src={imgSrc} alt={name} /> 
        <p>{name}</p>
        <h4>${price}</h4>
        <button onClick={() => handler({name, price, id , quantity : 1, imgSrc})}>Add to Cart</button>
    </div >
)

export default Home
