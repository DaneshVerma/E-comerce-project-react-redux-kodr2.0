import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../screen/authscreens/Login'
import Register from '../screen/authscreens/register'
import MainLayout from '../layouts/MainLayout'
import ProductSCreen from '../screen/mainscreen/ProductSCreen'
import HomeScreen from '../screen/mainscreen/HomeScreen'
import ProductDetail from '../screen/mainscreen/ProductDetail'
import CartScreen from '../screen/mainscreen/CartScreen'
import AdminLayout from '../layouts/AdminLayout'
import AdminHome from '../screen/adminscreen/AdminHome'
import AllProductsAdmin from '../screen/adminscreen/AllProductsAdmin'


const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path: '/',
            element: <AuthLayout />,
            children: [
                {
                    index: true,
                    element: <Login />
                },
                {
                    path: 'register',
                    element: <Register />
                }
            ]
        },
        {
            path:'/main',
            element: <MainLayout />,
            children: [
                {
                    index: true,
                    element: <HomeScreen />
                },
                {
                    path: 'product',
                    element: <ProductSCreen />
                },
                {
                    path: 'product/:id',
                    element: <ProductDetail />
                },
                {
                    path: 'cart',
                    element: <CartScreen />
                }
            ]
        },
        {
            path:'/admin',
            element: <AdminLayout />,
            children:[
                {
                    index:true,
                    element: <AdminHome />,
                },
                {
                    path: 'products',
                    element: <AllProductsAdmin />
                }
            ]
        }
    ])
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter
