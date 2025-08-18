// import { createContext, useEffect, useState } from "react";
//  import axios from "axios";

//export const StoreContext = createContext(null);

 // const StoreContextProvider = (props) => {
 //   const [cartItems, setCartItems] = useState({});
 //   const url = "http://localhost:4000";
 // const [token, setToken] = useState(localStorage.getItem("token") || "");
 //   const [food_list, setFoodList] = useState([]);
 // 
 //   // helper: unified headers
 //   const getAuthHeaders = (tokenValue) => {
 //     return {
 //       token: tokenValue,
 //       Authorization: `Bearer ${tokenValue}`,
 //     };
 //   };
 // 
 //   // ⬅️ Interceptor to handle expired or missing token
 //   useEffect(() => {
 //     const interceptor = axios.interceptors.response.use(
 //       (response) => response,
 //       (error) => {
 //         if (error.response && error.response.status === 401) {
 //           console.warn("Token expired or unauthorized. Logging out...");
 //           localStorage.removeItem("token");
 //           setToken("");
 //           window.location.href = "/login";
 //         }
 //         return Promise.reject(error);
 //       }
 //     );
 //     return () => axios.interceptors.response.eject(interceptor);
 //   }, []);
 // 
 //   const addToCart = async (itemId) => {
 //     if (!cartItems[itemId]) {
 //       setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
 //     } else {
 //       setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
 //     }
 //     if (token) {
 //       await axios.post(url + "/api/cart/add", { itemId }, { headers: getAuthHeaders(token) });
 //     }
 //   };
 // 
 //   const removeFromCart = async (itemId) => {
 //     setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
 //     if (token) {
 //       await axios.post(url + "/api/cart/remove", { itemId }, { headers: getAuthHeaders(token) });
 //     }
 //   };
 // 
 //   const getTotalCartAmount = () => {
 //     let totalAmount = 0;
 //     for (const item in cartItems) {
 //       if (cartItems[item] > 0) {
 //         let itemInfo = food_list.find((product) => product._id === item);
 //         if (itemInfo) {
 //           totalAmount += itemInfo.price * cartItems[item];
 //         }
 //       }
 //     }
 //     return totalAmount;
 //   };
 // 
 //   const fetchFoodList = async () => {
 //     const response = await axios.get(url + "/api/food/list");
 //     setFoodList(response.data.data);
 //   };
 // 
 //   const loadCartData = async (tokenValue) => {
 //     await axios.post(url + "/api/cart/get", {}, { headers: getAuthHeaders(tokenValue) })
 //       .then((res) => setCartItems(res.data.cartData))
 //       .catch((err) => console.error("Cart load failed:", err));
 //   };
 // 
 //   useEffect(() => {
 //     async function loadData() {
 //       await fetchFoodList();
 //       const savedToken = localStorage.getItem("token");
 //       if (savedToken) {
 //         setToken(savedToken);
 //         await loadCartData(savedToken);
 //       }
 //     }
 //     loadData();
 //   }, []);
 // 
 //   const contextValue = {
 //     food_list,
 //     cartItems,
 //     setCartItems,
 //     addToCart,
 //     removeFromCart,
 //     getTotalCartAmount,
 //     url,
 //     token,
 //     setToken,
 //   };
 // 
 //   return (
 //     <StoreContext.Provider value={contextValue}>
 //       {props.children}
 //     </StoreContext.Provider>
 //   );
 // };
 // 
 // export default StoreContextProvider;
 //  new code

 import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const url = "http://localhost:4000" || "https://food-app-tomato.onrender.com";
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [food_list, setFoodList] = useState([]);
  const [showLogin, setShowLogin] = useState(false); // ✅ new

  const getAuthHeaders = (tokenValue) => ({
    token: tokenValue,
    Authorization: `Bearer ${tokenValue}`,
  });

  // Interceptor: handle expired or missing token
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          console.warn("Token expired or unauthorized. Showing login popup...");
          localStorage.removeItem("token");
          setToken("");
          setShowLogin(true); // ✅ show login popup
        }
        return Promise.reject(error);
      }
    );
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  const addToCart = async (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] ? prev[itemId] + 1 : 1,
    }));

    if (token) {
      await axios.post(url + "/api/cart/add", { itemId }, { headers: getAuthHeaders(token) });
    } else {
      setShowLogin(true); // show login if not logged in
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));

    if (token) {
      await axios.post(url + "/api/cart/remove", { itemId }, { headers: getAuthHeaders(token) });
    } else {
      setShowLogin(true); // show login if not logged in
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list.find((p) => p._id === item);
        if (itemInfo) totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const fetchFoodList = async () => {
    const response = await axios.get(url + "/api/food/list");
    setFoodList(response.data.data);
  };

  const loadCartData = async (tokenValue) => {
    try {
      const res = await axios.post(url + "/api/cart/get", {}, { headers: getAuthHeaders(tokenValue) });
      setCartItems(res.data.cartData);
    } catch (err) {
      console.error("Cart load failed:", err);
    }
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      if (token) {
        await loadCartData(token);
      } else {
        setShowLogin(true); // show login if no token
      }
    }
    loadData();
  }, []);

  return (
    <StoreContext.Provider
      value={{
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken,
        showLogin,        // ✅ expose popup state
        setShowLogin,     // ✅ expose popup setter
      }}
    >
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
