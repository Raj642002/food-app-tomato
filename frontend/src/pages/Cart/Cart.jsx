//ort React, { useContext } from 'react'
//ort './Cart.css'
//ort { StoreContext } from '../../components/context/StoreContext'
//ort { useNavigate } from 'react-router-dom';
//
//st Cart = () => {
//onst {cartItems,food_list,removeFromCart,getTotalCartAmount,url}=useContext(StoreContext);
//onst navigate=useNavigate();
//
//eturn (
// <div className='cart'>
//     <div className="cart-items">
//        <div className="cart-items-title">
//         <p>Items</p>
//         <p>Title</p>
//         <p>Price</p>
//         <p>Quantity</p>
//         <p>Total</p>
//         <p>Remove</p>
//        </div>
//        <br />
//        <hr />
//         {food_list.map((item,index)=>{
//          if(cartItems[item._id]>0)
//           {
//           return (
//             <div key={item._id}>
//               <div className="cart-items-title cart-items-item">
//                  <img src={url+"/images/"+item.image} alt="" />
//                  <p>{item.name}</p>
//                  <p>${item.price}</p>
//                  <p>{cartItems[item._id]}</p>
//                   <p>${item.price*cartItems[item._id]}</p>
//                   <p onClick={()=>removeFromCart(item._id)}className='cross'>X</p>
//             </div>
//               <hr/>
//             </div>
//            
//            
//           )
//          }
//         })}
//     </div>
//     <div className="cart-bottom">
//       <div className="cart-total">
//         <h2>Cart Totals</h2>
//         <div>
//            <div className='cart-total-details'>
//                <p>Subtotal</p>
//                <p>${getTotalCartAmount()}</p>
//            </div>
//            <hr />
//            <div className='cart-total-details'>
//                 <p>Delivery Fee</p>
//                 <p>{2}</p>
//            </div>
//            <hr />
//            <div className='cart-total-details'>
//                     <b>Total</b>
//                     <b>${getTotalCartAmount()+2}</b>
//            </div>
//            <button onClick={()=>navigate('/order')} >PROCEED To CHECKOUT</button>
//         </div>
//         <div className="cart-promocode">
//           <div>
//              <p>If you have a promo code, Enter it here  </p>
//              <div className="cart-promocode-input">
//               <input type='text' placeholder='promo code' />
//               <button>submit</button>
//              </div>
//           </div>
//         </div>
//       </div>
//     </div>
// </div>
//
//}

//export default Cart

// new code
import React, { useContext, useEffect } from 'react';
import './Cart.css';
import { StoreContext } from '../../components/context/StoreContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url, token, setCartItems, setShowLogin } = useContext(StoreContext);
  const navigate = useNavigate();

  // Load cart from backend on mount if user is logged in
  useEffect(() => {
    const loadCart = async () => {
      if (!token) return; // don't fetch if no user logged in
      try {
        const res = await axios.post(
          url + '/api/cart/get',
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data.cartData) {
          setCartItems(res.data.cartData);
        }
      } catch (err) {
        console.error("Failed to fetch cart:", err);
      }
    };

    loadCart();
  }, [token]);

  const handleCheckout = () => {
    if (!token) {
      setShowLogin(true);
      navigate('/');
      return;
    }

    if (getTotalCartAmount() === 0) {
      alert("Your cart is empty!");
      return;
    }

    navigate('/order');
  };

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className="cart-items-title cart-items-item">
                  <img src={url + "/images/" + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p
                    onClick={() => removeFromCart(item._id)}
                    className='cross'
                  >X</p>
                </div>
                <hr />
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className='cart-total-details'>
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className='cart-total-details'>
              <p>Delivery Fee</p>
              <p>$2</p>
            </div>
            <hr />
            <div className='cart-total-details'>
              <b>Total</b>
              <b>${getTotalCartAmount() + 2}</b>
            </div>
            <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
          </div>
          <div className="cart-promocode">
            <div>
              <p>If you have a promo code, Enter it here</p>
              <div className="cart-promocode-input">
                <input type='text' placeholder='promo code' />
                <button>submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

