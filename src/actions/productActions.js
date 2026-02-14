import axios from 'axios';
import { productsFail, productsSuccess, productsRequest, adminProductsRequest, adminProductsSuccess, adminProductsFail } from '../slices/productsSlice';
import { productFail, productSuccess, productRequest, createReviewRequest, createReviewSuccess, createReviewFail, newProductRequest, newProductSuccess, newProductFail, deleteProductRequest, deleteProductSuccess, deleteProductFail, updateProductRequest, updateProductSuccess, updateProductFail, reviewsRequest, reviewsSuccess, reviewsFail, deleteReviewRequest, deleteReviewSuccess, deleteReviewFail } from '../slices/productSlice';




export const getProducts = (keyword, price, category, rating, currentPage) => async (dispatch) => {

    try {  
        dispatch(productsRequest()) 

        let  link = `/api/v1/products`;
        
        /* if(currentPage){
             link = `/api/v1/products?page=${currentPage || 0}`;
        }  */  
        if(currentPage){
            link += `?page=${currentPage || 0}`;
       }    
        
        if(keyword) {
            link += `&keyword=${keyword}`
        }
        if(price) {
            link += `&price[gte]=${price[0]}&price[lte]=${price[1]}`
        }
        if(category) {
            link += `&category=${category}`
        }
        if(rating) {
            link += `&ratings=${rating}`
        }
        
        const { data }  =  await axios.get(link);
        dispatch(productsSuccess(data))
    } catch (error) {
        //handle error
        console.log(error.response.data.message)
        dispatch(productsFail(error.response.data.message))
    }
    
}

/* export const getProductsByCategory = (keyword, price, category, rating, currentPage) => async (dispatch) => {

    try {  
        dispatch(productsRequest()) 

        let  link = `api/v1/category-products?category=Men`;
        
          
        if(currentPage){
            link += `?page=${currentPage || 0}`;
       }    
        
        if(keyword) {
            link += `&keyword=${keyword}`
        }
        if(price) {
            link += `&price[gte]=${price[0]}&price[lte]=${price[1]}`
        }
        if(category) {
            link += `&category=${category}`
        }
        if(rating) {
            link += `&ratings=${rating}`
        }
        
        const { data }  =  await axios.get(link);
        dispatch(productsSuccess(data))
    } catch (error) {
        //handle error
        console.log(error.response.data.message)
        dispatch(productsFail(error.response.data.message))
    }
    
} */

// This is the correct code with out error
/* export const getProducts = (keyword, price, category, rating, currentPage) => async (dispatch) => {
    try {  
        dispatch(productsRequest()) 

        // Define the base link without any query parameters
        let link = '/api/v1/products';

        const params = {
            page: currentPage || 1 // Default to 1 if currentPage is not provided
        };

        if(keyword) {
            params.keyword = keyword;
        }
        if(price) {
            params['price[gte]'] = price[0];
            params['price[lte]'] = price[1];
        }
        if(category) {
            params.category = category;
        }
        if(rating) {
            params.ratings = rating;
        }

        // Fetch the total number of pages
        const { data: { totalPages } } = await axios.get(`${link}?page=1`);

        // Create an array to store the results from each request
        const allProducts = [];

        for (let page = 1; page <= totalPages; page++) {
            const response = await axios.get(`${link}?page=${page}`, { params });
            allProducts.push(...response.data);
        }

        dispatch(productsSuccess(allProducts))
    } catch (error) {
        // Handle error
        dispatch(productsFail(error.response.data.message))
    }
} */



/* export const getProducts = (keyword, price, category, rating, currentPage) => async (dispatch) => {
    try {  
        dispatch(productsRequest()) 
        let config = {
            params: {
                page: currentPage,
            }
        };

        if(keyword) {
            config.params.keyword = keyword;
        }
        if(price) {
            config.params['price[gte]'] = price[0];
            config.params['price[lte]'] = price[1];
        }
        if(category) {
            config.params.category = category;
        }
        if(rating) {
            config.params.ratings = rating;
        }
        
        const { data }  =  await axios.get('/api/v1/products', config);
        dispatch(productsSuccess(data))
    } catch (error) {
        //handle error
        dispatch(productsFail(error.response.data.message))
    }
} */

export const getProductsByCategory = (category) => async (dispatch) => {
    const getToken =  localStorage.getItem('token');
    //console.log(getToken)
    const config = {
        headers: {
          Authorization: `Bearer ${getToken}`,
        },
      };
    try {  
        dispatch(productRequest()) 
        const { data }  =  await axios.get(`/api/v1/category-products?category=Men`,config);
        console.log(data)
        dispatch(productSuccess(data))
    } catch (error) {
        //handle error
        dispatch(productFail(error.response.data.message))
    }
    
}


export const getProduct = id => async (dispatch) => {
    const getToken =  localStorage.getItem('token');
    //console.log(getToken)
    const config = {
        headers: {
          Authorization: `Bearer ${getToken}`,
        },
      };
    try {  
        dispatch(productRequest()) 
        const { data }  =  await axios.get(`/api/v1/product/${id}`,config);
        dispatch(productSuccess(data))
    } catch (error) {
        //handle error
        dispatch(productFail(error.response.data.message))
    }
    
}

/* export const createReview = reviewData => async (dispatch) => {

    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(createReviewRequest()) 
        const config = {
            headers : {
                'Content-type': 'application/json'
            }
        }
        const { data }  =  await axios.put(`/api/v1/review`,reviewData, config,
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(createReviewSuccess(data))
    } catch (error) {
        //handle error
        dispatch(createReviewFail(error.response.data.message))
    }
    
} */


    export const createReview = (reviewData) => async (dispatch) => {
  const getToken = localStorage.getItem("token");

  try {
    dispatch(createReviewRequest());

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken}`,
      },
    };

    const { data } = await axios.put(`/api/v1/review`, reviewData, config);

    dispatch(createReviewSuccess(data));
  } catch (error) {
    dispatch(
      createReviewFail(error.response?.data?.message || "Something went wrong")
    );
  }
};





export const getAdminProducts  =  async (dispatch) => {
    const getToken =  localStorage.getItem('token');
    //console.log(getToken)
    const config = {
        headers: {
          Authorization: `Bearer ${getToken}`,
        },
      };

    try {  
        dispatch(adminProductsRequest()) 
        const { data }  =  await axios.get(`/api/v1/admin/products`, config
        /* {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        } */);
        dispatch(adminProductsSuccess(data))
    } catch (error) {
        //handle error
        dispatch(adminProductsFail(error.response.data.message))
    }
    
}


export const createNewProduct  =  productData => async (dispatch) => {
    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(newProductRequest())         
            
        const { data }  =  await axios.post(`/api/v1/admin/product/new`, productData,
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(newProductSuccess(data))
    } catch (error) {
        //handle error
        dispatch(newProductFail(error.response.data.message))
    }
    
}

export const deleteProduct  =  id => async (dispatch) => {

    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(deleteProductRequest()) 
        await axios.delete(`/api/v1/admin/product/${id}`,
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(deleteProductSuccess())
    } catch (error) {
        //handle error
        dispatch(deleteProductFail(error.response.data.message))
    }
    
}

export const updateProduct  =  (id, productData) => async (dispatch) => {

    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(updateProductRequest()) 
        const { data }  =  await axios.put(`/api/v1/admin/product/${id}`,
        productData,
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(updateProductSuccess(data))
    } catch (error) {
        //handle error
        dispatch(updateProductFail(error.response.data.message))
    }
    
}


export const getReviews =  id => async (dispatch) => {

    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(reviewsRequest()) 
        const { data }  =  await axios.get(`/api/v1/admin/reviews`,{params: {id}},
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(reviewsSuccess(data))
    } catch (error) {
        //handle error
        dispatch(reviewsFail(error.response.data.message))
    }
    
}

export const deleteReview =  (productId, id) => async (dispatch) => {

    const getToken =  localStorage.getItem('token');
    try {  
        dispatch(deleteReviewRequest()) 
        await axios.delete(`/api/v1/admin/review`,{params: {productId, id}},
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        });
        dispatch(deleteReviewSuccess())
    } catch (error) {
        //handle error
        dispatch(deleteReviewFail(error.response.data.message))
    }
    
}
