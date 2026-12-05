import { Routes, Route } from "react-router-dom"

import BaseButton from "./components/sahred/BaseButton"


import { ShoppingCart } from "lucide-react"
import BaseInput from "./components/sahred/BaseInput"
import { useState } from "react"
import Layout from "./layouts/Layout"


import Home from "./pages/Home"
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import CheckOut from "./pages/Checkout"
import WishList from "./pages/WishList"
import NotFound from "./pages/NotFound"
import ProductDetails from "./pages/ProductDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"



function App() {
  const [inputValue, setInputValue] = useState("")


  
  function handelBtnClick(){
    console.log("Button clicked")
  }
  return(
    <>
    <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<CheckOut />} />
          <Route path="wishlist" element={<WishList />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      {/* <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <BaseButton 
        onClick={handelBtnClick}
        className="flex-1 !py-3 sm:flex-none sm:!px-8"
      >
        <ShoppingCart size={18} /> Add to cart
      </BaseButton>

      <BaseInput 
        type="text"
        placeholder="Enter your text here"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="flex-1 !py-3 sm:flex-none sm:!px-8"
      /> */}
    </>
  )
}

export default App