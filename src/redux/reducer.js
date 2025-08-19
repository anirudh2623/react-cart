import { createReducer } from "@reduxjs/toolkit";

export const cartReducer = createReducer({

    cartItems : [],
    subtotal : 0,
    shipping : 0,
    tax : 0, 
    total : 0,

    },
        (builder)=>{
            builder.addCase('addToCart',(state, action)=>{
                const item = action.payload;
                const isItemExist = state.cartItems.find(i=> i.id === item.id);

                if(isItemExist){
                    state.cartItems.forEach(i=>{
                        if(i.id === item.id){
                            i.quantity++
                        }
                    })
                } else {
                    state.cartItems.push(item);
                }

            })

            builder.addCase('decrement', (state, action)=>{
                const id = action.payload;
                const item = state.cartItems.find(i => i.id === id);

                if(item.quantity > 1){
                    item.quantity--;
                } else {
                    state.cartItems = state.cartItems.filter((i) => i.id !== id);
                }
            })

            builder.addCase('deleteFromCart', (state, action)=>{
               state.cartItems = state.cartItems.filter(i => i.id !== action.payload);
            })

            builder.addCase('calculatePrice', (state)=>{
                let sum = 0;
                state.cartItems.forEach(i => {
                    sum += i.price * i.quantity;
                })

                state.subtotal = sum;
                
                state.shipping = (state.subtotal > 0) ? (state.subtotal > 200 ? 0 : 5) : 0 

                state.tax = +(state.subtotal * 0.18).toFixed();
                state.total = state.subtotal + state.shipping + state.tax;
            })
        })