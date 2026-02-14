/* import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsByCategory } from "../../actions/productActions";
import Loader from "../layouts/Loader";
import MetaData from "../layouts/MetaData";
import Product from "./Product";
import  {toast} from 'react-toastify';
import Pagination from 'react-js-pagination';

export  default function ProductMen(){
    const dispatch = useDispatch();
    const {products, loading, error, productsCount, resPerPage} =    useSelector((state) => state.productsState)
    const [currentPage, setCurrentPage] = useState(1);
 
    const setCurrentPageNo = (pageNo) =>{

        setCurrentPage(pageNo)
       
    }

    useEffect(()=>{
        if(error) {
            return toast.error(error,{
                position: toast.POSITION.BOTTOM_CENTER
            })
        }
        dispatch(getProductsByCategory()) 
    }, [error, dispatch, currentPage])


    return (
        <Fragment>
            {loading ? <Loader/>:
                <Fragment>
                    <MetaData title={'Buy Best Products'} />
                    <h1 id="products_heading">Men's Collection's</h1>
                    <section id="products" className="container mt-5">
                        <div className="row">
                            { products && products.map(product => (
                                 <Product col={4} key={product._id}  product={product} categoryToRender="Men" />
                            ))}
                        
                        </div>
                    </section>
                    {productsCount > 0 && productsCount > resPerPage?
                    <div className="d-flex justify-content-center mt-5">
                           <Pagination 
                                activePage={currentPage}
                                onChange={setCurrentPageNo}
                                totalItemsCount={productsCount}
                                itemsCountPerPage={resPerPage}
                                nextPageText={'Next'}
                                firstPageText={'First'}
                                lastPageText={'Last'}
                                itemClass={'page-item'}
                                linkClass={'page-link'}
                           />     
                    </div> : null }
                </Fragment>
           }
        </Fragment>
    )
} */ 

/* import React, { Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProductsByCategory } from '../../actions/productActions';
import Loader from '../layouts/Loader';
import MetaData from '../layouts/MetaData';
import Product from './Product';

const ProductMen = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.productsState);

    useEffect(() => {
        dispatch(getProductsByCategory);
    }, [dispatch]);

    return (
        <Fragment>
            {loading ? (
                <Loader />
            ) : error ? (
                <h2>Error: {error}</h2>
            ) : (
                <Fragment>
                    <MetaData title={'Men Products'} />
                    <h1 id="products_heading">Men's Collection</h1>
                    <section id="products" className="container mt-5">
                        <div className="row">
                            {products.map(product => (
                                <Product col={4} key={product._id} product={product} />
                            ))}
                        </div>
                    </section>
                </Fragment>
            )}
        </Fragment>
    );
};

export default ProductMen; */


import React, { Fragment, useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import Loader from "../layouts/Loader";
import MetaData from "../layouts/MetaData";

import  {toast} from 'react-toastify';
import Pagination from 'react-js-pagination';
import axios from 'axios';
import Product from './Product';

export default function ProductList({ category }) {
  const [products, setProducts] = useState([]);
  const { loading, error, productsCount, resPerPage} =    useSelector((state) => state.productsState)
    const [currentPage, setCurrentPage] = useState(1);
 
    const setCurrentPageNo = (pageNo) =>{

        setCurrentPage(pageNo)
       
    }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if(error) {
            return toast.error(error,{
                position: toast.POSITION.BOTTOM_CENTER
            })
        }
        const response = await axios.get(`/api/v1/category-products?category=Men`);
        setProducts(response.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, [category, error]);

  /* return (
    <div className="row">
        <h2 style={{marginTop:'20px'}}>Men's Collection</h2>
      {products.map((product) => (
        <Product key={product._id} product={product} />
      ))}
    </div>
  ); */
  return (
    <Fragment>
            {loading ? <Loader/>:
                <Fragment>
                    <MetaData title={'Buy Best Products'} />
                    <h1 id="products_heading">Men's Collection</h1>
                    <section id="products" className="container mt-5">
                        <div className="row">
                            { products && products.map(product => (
                                 <Product col={4} key={product._id}  product={product} />
                            ))}
                        
                        </div>
                    </section>
                    {productsCount > 0 && productsCount > resPerPage?
                    <div className="d-flex justify-content-center mt-5">
                           <Pagination 
                                activePage={currentPage}
                                onChange={setCurrentPageNo}
                                totalItemsCount={productsCount}
                                itemsCountPerPage={resPerPage}
                                nextPageText={'Next'}
                                firstPageText={'First'}
                                lastPageText={'Last'}
                                itemClass={'page-item'}
                                linkClass={'page-link'}
                           />     
                    </div> : null }
                </Fragment>
           }
        </Fragment>
  )
}


