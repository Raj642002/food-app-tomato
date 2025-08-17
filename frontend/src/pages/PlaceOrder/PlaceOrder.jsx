//  import React, { useContext, useEffect, useState } from 'react';
//  import { useParams } from 'react-router-dom';
//  import { StoreContext } from '../../components/context/StoreContext';
//  import axios from 'axios';
//  import './PlaceOrder.css';
//  
//   const PlaceOrder = () => {
//    const { orderId } = useParams();
//    const { url, token } = useContext(StoreContext);
//    const [order, setOrder] = useState(null);
//    const [loading, setLoading] = useState(true);
//  
//    // Fetch order details from backend
//    useEffect(() => {
//      const fetchOrder = async () => {
//        try {
//          const response = await axios.get(`${url}/api/order/${orderId}`, {
//            headers: { Authorization: `Bearer ${token}` }
//          });
//  
//          if (response.data.success) {
//            setOrder(response.data.order);
//          } else {
//            alert("Failed to fetch order: " + (response.data.message || "Unknown error"));
//          }
//        } catch (error) {
//          console.error("Error fetching order:", error);
//          alert("Failed to fetch order. Check console for details.");
//        } finally {
//          setLoading(false);
//        }
//      };
//  
//      fetchOrder();
//    }, [orderId, token, url]);
//  
//  
//
//    const handlePayment = async () => {
//     if (!order) return <p>Loading order...</p>;
//      try {
//        const response = await axios.post(
//          `${url}/api/order/pay`,
//          { orderId: order._id, amount: order.amount },
//          { headers: { Authorization: `Bearer ${token}` } }
//        );
//  
//        if (response.data.success) {
//          window.location.replace(response.data.session_url); // redirect to payment
//        } else {
//          alert("Payment failed: " + (response.data.message || "Unknown error"));
//        }
//      } catch (error) {
//        console.error("Payment error:", error);
//        alert("Payment failed. Check console for details.");
//      }
//    };
//  
//    if (loading) return <p>Loading order...</p>;
//    if (!order) return <p>Order not found.</p>;
//  
//  return (
//    <div className='place-order'>
//      <h2>Order Summary</h2>
//      <div className='place-order-items'>
//        {order.items.map((item) => (
//          <div key={item._id} className='order-item'>
//            <p>{item.name}</p>
//            <p>Quantity: {item.quantity}</p>
//            <p>Price: ${item.price * item.quantity}</p>
//          </div>
//        ))}
//      </div>
//      <h3>Total: ${order.amount}</h3>
//
//      <h2>Delivery Address</h2>
//      <p>{order.address.street}, {order.address.city}, {order.address.state}, {order.address.zipcode}, {order.address.country}</p>
//      <p>Phone: {order.address.phone || 'N/A'}</p>
//
//      <button onClick={handlePayment}>Proceed to Payment</button>
//    </div>
//  );
//};
//
//export default PlaceOrder;
//// new code
////import React, { useEffect, useState, useContext } from "react";
////import { useParams } from "react-router-dom";
////import { StoreContext } from "../../components/context/StoreContext";
////import axios from "axios";
////import './PlaceOrder.css';
////
////const PlaceOrder = () => {
////  const { orderId } = useParams();
////  const { url, token } = useContext(StoreContext);
////
////  const [order, setOrder] = useState(null);
////  const [deliveryInfo, setDeliveryInfo] = useState({
////    firstName: "",
////    lastName: "",
////    email: "",
////    street: "",
////    city: "",
////    state: "",
////    zipcode: "",
////    country: "",
////    phone: ""
////  });
////
////  useEffect(() => {
////    const fetchOrder = async () => {
////      try {
////        const res = await axios.get(`${url}/api/order/${orderId}`, {
////          headers: { Authorization: `Bearer ${token}` }
////        });
////        setOrder(res.data.order);
////      } catch (error) {
////        console.error("Failed to fetch order:", error);
////      }
////    };
////    fetchOrder();
////  }, [orderId, url, token]);
////
////  const handleChange = (e) => {
////    const { name, value } = e.target;
////    setDeliveryInfo(prev => ({ ...prev, [name]: value }));
////  };
////
////  const handlePlaceOrder = async (e) => {
////    e.preventDefault();
////    alert("Order confirmed! Implement payment integration here.");
////    // You can call Razorpay here if needed
////  };
////
////  if (!order) return <p>Loading order...</p>;
////
////  return (
////    <div className="place-order">
////      <form onSubmit={handlePlaceOrder}>
////        <div className="place-order-left">
////          <h2>Delivery Information</h2>
////          {Object.keys(deliveryInfo).map(key => (
////            <input
////              key={key}
////              name={key}
////              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
////              value={deliveryInfo[key]}
////              onChange={handleChange}
////              required
////            />
////          ))}
////        </div>
////
////        <div className="place-order-right">
////          <h2>Order Summary</h2>
////          {order.items.map(item => (
////            <div key={item._id} className="cart-item">
////              <p>{item.name} x {item.quantity}</p>
////              <p>${item.price * item.quantity}</p>
////            </div>
////          ))}
////          <h3>Total: ${order.amount}</h3>
////          <button type="submit">CONFIRM ORDER</button>
////        </div>
////      </form>
////    </div>
////  );
////};
////
////export default PlaceOrder;
//// third code 
//

import React, { useContext, useState, useEffect } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../components/context/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url, setShowLogin } = useContext(StoreContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);

  // Redirect to login if token is missing
  useEffect(() => {
    if (!token) {
      setShowLogin(true);
      navigate('/');
    }
  }, [token]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prevData => ({ ...prevData, [name]: value }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    // Prepare order items
    const orderItems = food_list
      .filter(item => cartItems[item._id] > 0)
      .map(item => ({
        ...item,
        quantity: cartItems[item._id]
      }));

    if (orderItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      userId: token, // assuming token represents logged-in user
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2, // include delivery fee
    };

    try {
      setLoading(true);
      const response = await axios.post(`${url}/api/order/place`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const { razorpayOrderId, orderId, amount, key } = response.data;

        // Redirect to Razorpay payment page
        const options = {
          key,
          amount: amount * 100, // in paise
          currency: "INR",
          name: "Food Order",
          description: `Order #${orderId}`,
          order_id: razorpayOrderId,
          handler: function (res) {
            alert("Payment successful!");
            navigate('/');
          },
          prefill: {
            name: data.firstName + " " + data.lastName,
            email: data.email,
            contact: data.phone
          },
          theme: { color: "#F37254" }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert(response.data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Order placement failed:", error);
      alert("Failed to place order. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={placeOrder} className='place-order'>
        <div className='place-order-left'>
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' />
            <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name' />
          </div>
          <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
          <input required name='street' onChange={onChangeHandler} value={data.street} type='text' placeholder='Street' />
          <div className="multi-fields">
            <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
            <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
          </div>
          <div className="multi-fields">
            <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' />
            <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
          </div>
          <input required name='phone' onChange={onChangeHandler} value={data.phone} type='text' placeholder='Phone no' />
        </div>

        <div className='place-order-right'>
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
              <button type='submit' disabled={loading}>
                {loading ? "Processing..." : "PROCEED TO PAYMENT"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PlaceOrder;
