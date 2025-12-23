import Layout from "./Layout";
import ProductDetails from "./pages/ProductDetailPage/ProductDetails";
import ProductListPage from "./pages/ProductListPage/ProductListPage";
import { loadProductById } from "./routes/products";
import Shop from "./Shop";
import {
  createBrowserRouter,
} from "react-router-dom";


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
        {
            path: '/',
            element: <Shop />
        }, 
        {
            path: '/womens',
            element: <ProductListPage categoryType={'WOMEN'} />
        }, 
        {
            path: '/men',
            element: <ProductListPage categoryType={'MEN'} />
        }, 
        {
            path: '/product/:productId',
            loader: loadProductById,
            element: <ProductDetails  />
        }
    ]
  },
]);