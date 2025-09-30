import React,{Suspense} from 'react'
// import ProductList from './Component/ProductList'
import {Route,Routes,BrowserRouter} from 'react-router-dom'
// import ProductDetail from './Component/ProductDetail'
import Header from './Component/Header'
import CartProvider from './Context/cartContext'
import store from './Store/store'
import { Provider } from 'react-redux'
const ProductList = React.lazy(()=>import("./Component/ProductList"))
const ProductDetail = React.lazy(()=> import("./Component/ProductDetail"))

function App() {
  return (
    <Provider store={store}>
        <h1 className='text-4xl text-purple-600 font-semibold flex justify-center'>E-Commerce</h1>
        <Header/>
        
          <Routes>
            <Route path='/' element= {<Suspense fallback={"Loading..."}><ProductList/></Suspense>}/>
            <Route path='/productdetail/:id' element={<Suspense fallback={"Loading...."}><ProductDetail/></Suspense>}/>
          </Routes>
      
      
    </Provider>
  )
}

export default App
