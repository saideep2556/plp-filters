import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';
import './styles/App.css'
import MainLayout from './layout/MainLayout'
import Homepage from './pages/Homepage'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/404NotFound';
function App() {
  

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={<Homepage/>}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/product/:id' element={<ProductDetail />}></Route>
        <Route path='*' element={<NotFound/>}></Route>
      </Route>
    )
  )
  return (
    <RouterProvider router={router} />
  )
}
export default App
