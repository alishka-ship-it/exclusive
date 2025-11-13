import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import Wishes from './pages/Wishes'
import Cart from './pages/Cart'
import Notfound from './pages/Notfound'
import Info from './pages/Info'

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "signup",
                element: <Signup />,
            },
            {
                path: "signin",
                element: <Signin />
            },
            {
                path: "wishes",
                element: <Wishes />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "*",
                element: <Notfound />
            },
            {
                path: "info",
                element: <Info />
            },
        ]
    }
])

export default myRouter