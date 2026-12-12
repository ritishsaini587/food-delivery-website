import { createContext, useEffect, useState } from "react";
import { food_list, menu_list } from "../assets/assets";
import { getCurrentUser } from "../utils/auth";


// Create Context
export const StoreContext = createContext(null);


// Name for localStorage
const CART_KEY = "cartItems";


// Context Provider
const StoreContextProvider = (props) => {

    // Cart state
    const [cartItems, setCartItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || {};
        } catch {
            return {};
        }
    });


    // User state
    const [token, setToken] = useState(getCurrentUser());


    // Currency
    const currency = "₹";


    // Delivery charge
    const deliveryCharge = 50;


    // Add food item to cart
    const addToCart = (itemId) => {

        let quantity = cartItems[itemId];

        if (quantity === undefined) {
            quantity = 0;
        }

        quantity = quantity + 1;

        let newCart = {
            ...cartItems
        };

        newCart[itemId] = quantity;

        setCartItems(newCart);
    };


    // Remove food item from cart
    const removeFromCart = (itemId) => {

        let quantity = cartItems[itemId];

        if (quantity === undefined) {
            quantity = 0;
        }

        quantity = quantity - 1;

        if (quantity < 0) {
            quantity = 0;
        }

        let newCart = {
            ...cartItems
        };

        newCart[itemId] = quantity;

        setCartItems(newCart);
    };


    // Calculate total price
    const getTotalCartAmount = () => {

        let total = 0;

        for (let itemId in cartItems) {

            let quantity = cartItems[itemId];

            if (quantity > 0) {

                let foodItem = food_list.find(
                    (food) => food._id === itemId
                );

                if (foodItem !== undefined) {

                    let price = foodItem.price;

                    let itemTotal = price * quantity;

                    total = total + itemTotal;
                }
            }
        }

        return total;
    };


    // Save cart in localStorage
    useEffect(() => {

        let cartData = JSON.stringify(cartItems);

        localStorage.setItem(CART_KEY, cartData);

    }, [cartItems]);


    // Data shared with other components
    const contextValue = {

        food_list,
        menu_list,

        cartItems,
        setCartItems,

        addToCart,
        removeFromCart,

        getTotalCartAmount,

        token,
        setToken,

        currency,
        deliveryCharge
    };


    return (

        <StoreContext.Provider value={contextValue}>

            {props.children}

        </StoreContext.Provider>

    );
};


export default StoreContextProvider;