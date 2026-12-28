import {BrowserRouter,Routes,Route} from 'react-router-dom'
import {Book} from '../pages/Books'
import BookDetails from "../pages/BookDetails";
import {Login} from "../pages/Login";
import { AdminBooks } from '../pages/AdminBook';
import Cart from "../pages/Cart";
import Home from "../pages/Home";
import { ProtectedRoute } from './productedRoutes';
import { FetchAuthorr } from '../pages/author';
import { Fetchcate } from '../pages/category';
import { Checkout } from '../pages/Checkout';
import { NotFound } from '../pages/NotfoundPage';
import { Orders } from '../pages/order';
import { OrdersA } from '../pages/orderAdmin';
function About(){
    return <h1>About</h1>
}
function Contact(){
    return <h1>Contact</h1>
}

export function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                
                <Route path='/book' element={<Book/>}/>
                <Route path="/books/:id" element={<BookDetails />}/>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute name='ADMIN'/>}>
                 <Route path='/admin/books' element={<AdminBooks/>}/>
                 <Route path='/categories' element={<Fetchcate/>}/>
                <Route path='/author' element={<FetchAuthorr/>}/>
                <Route path='/ordersa' element={<OrdersA/>}/>
            </Route>
                   <Route path='/cart' element={<Cart/>}/>
                <Route path='/about' element={<About/>}/>
                 <Route path='/' element={<Home/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/checkout'   element={<Checkout/>}/>
                <Route path='/*' element={<NotFound/>}/>
                <Route path='/orders' element={<Orders/>}/>

            </Routes>
        </BrowserRouter>
    )
}