/* import {addCartItemRequest, addCartItemSuccess} from '../slices/cartSlice';
import axios from 'axios'

export const addCartItem = (id, quantity) => async(dispatch) => {
    const getToken =  localStorage.getItem('token');
    try {
        dispatch(addCartItemRequest())
        const {data } = await axios.get(`/api/v1/product/${id}`,
        {
            headers: {
                Authorization: `Bearer ${getToken}`,
              },
        })
        dispatch(addCartItemSuccess({
            product: data.product._id,
            name: data.product.name,
            price: data.product.price,
            image: data.product.images[0].image,
            stock: data.product.stock,
            quantity
        }))
    } catch (error) {
        
    }
}
 */


import { addCartItemRequest, addCartItemSuccess } from '../slices/cartSlice';
import axios from 'axios';

export const addCartItem = (itemOrId, quantity) => async (dispatch) => {
  const getToken = localStorage.getItem('token');

  try {
    dispatch(addCartItemRequest());

    let item;

    if (typeof itemOrId === 'string') {
      // Case 1: User passed just product ID
      const { data } = await axios.get(`/api/v1/product/${itemOrId}`, {
        headers: {
          Authorization: `Bearer ${getToken}`,
        },
      });

      item = {
        product: data.product._id,
        name: data.product.name,
        price: data.product.price,
        offerPrice: data.product.offerPrice, 
        finalPrice:
          data.product.offerPrice && data.product.offerPrice > 0
            ? data.product.offerPrice
            : data.product.price,
        image: data.product.images[0]?.image,
        stock: data.product.stock,
        quantity,
      };
    } else {
      // Case 2: User passed the full product object directly
      item = {
        product: itemOrId.product,
        name: itemOrId.name,
        price: itemOrId.price,
        offerPrice: itemOrId.offerPrice,
        finalPrice:
          itemOrId.offerPrice && itemOrId.offerPrice > 0
            ? itemOrId.offerPrice
            : itemOrId.price,
        image: itemOrId.image,
        stock: itemOrId.stock,
        quantity: itemOrId.quantity || 1,
      };
    }

    dispatch(addCartItemSuccess(item));
  } catch (error) {
    console.error('Error adding item to cart:', error);
  }
};
