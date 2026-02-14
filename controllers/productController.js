const Product = require('../models/productModel');
const ErrorHandler = require('../utils/errorHandler')
const catchAsyncError = require('../middlewares/catchAsyncError')
const APIFeatures = require('../utils/apiFeatures');

//Get Products - /api/v1/products
exports.getProducts = catchAsyncError(async (req, res, next)=>{
    const resPerPage = 3;
    
    let buildQuery = () => {
        return new APIFeatures(Product.find(), req.query).search().filter()
    }
    
    const filteredProductsCount = await buildQuery().query.countDocuments({})
    const totalProductsCount = await Product.countDocuments({});
    let productsCount = totalProductsCount;

    if(filteredProductsCount !== totalProductsCount) {
        productsCount = filteredProductsCount;
    }
    
    const products = await buildQuery().paginate(resPerPage).query;

    res.status(200).json({
        success : true,
        count: productsCount,
        resPerPage,
        products
    })
})


//Create Product - /api/v1/product/new
exports.newProduct = catchAsyncError(async (req, res, next)=>{
    let images = []
    //let BASE_URL = process.env.BACKEND_URL || req.headers.origin;

    let BASE_URL = req.headers.origin;
    if(process.env.NODE_ENV === "production"){
        BASE_URL = `${req.protocol}://${req.get('host')}`
    }
    
    if(req.files && req.files.length > 0) {
        req.files.forEach( file => {
            let url = `${BASE_URL}/uploads/product/${file.originalname}`;
            images.push({ image: url })
        })
    }

    req.body.images = images;

    req.body.user = req.user.id;
    const product = await Product.create(req.body);
    res.status(201).json({
        success: true,
        product
    })
});



/* exports.newProduct = catchAsyncError(async (req, res, next) => {
  try {
      // Check if req.files is defined and has a length property
      //const images = req.files && req.files.length > 0 ? req.files.map((file) => file.path) : '';

      //req.body.images = images;
      req.body.user = req.user.id;

      const product = await Product.create(req.body);
      res.status(201).json({ success: true, product });
  } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Error saving product' });
  }
}); */




//Get Single Product - api/v1/product/:id
exports.getSingleProduct = catchAsyncError(async(req, res, next) => {
    const product = await Product.findById(req.params.id).populate('reviews.user','name email');

    if(!product) {
        return next(new ErrorHandler('Product not found', 400));
    }

    res.status(201).json({
        success: true,
        product
    })
})

//Update Product - api/v1/product/:id
exports.updateProduct = catchAsyncError(async (req, res, next) => {
    let product = await Product.findById(req.params.id);

    //uploading images
    let images = []

    //if images not cleared we keep existing images
    if(req.body.imagesCleared === 'false' ) {
        images = product.images;
    }
    let BASE_URL = process.env.BACKEND_URL;
    if(process.env.NODE_ENV === "production"){
        BASE_URL = `${req.protocol}://${req.get('host')}`
    }

    if(req.files.length > 0) {
        req.files.forEach( file => {
            let url = `${BASE_URL}/uploads/product/${file.originalname}`;
            images.push({ image: url })
        })
    }


    req.body.images = images;
    
    if(!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    })

    res.status(200).json({
        success: true,
        product
    })

})

//Delete Product - api/v1/product/:id
exports.deleteProduct = catchAsyncError(async (req, res, next) =>{
    const product = await Product.findByIdAndRemove(req.params.id);

    if(!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    //await product.remove();

    res.status(200).json({
        success: true,
        message: "Product Deleted!"
    })

})

//Create Review - api/v1/review
exports.createReview = catchAsyncError(async (req, res, next) =>{
    const  { productId, rating, comment } = req.body;

    const review = {
        user : req.user.id,
        rating,
        comment
    }

    const product = await Product.findById(productId);
   //finding user review exists
    const isReviewed = product.reviews.find(review => {
       return review.user.toString() == req.user.id.toString()
    })

    if(isReviewed){
        //updating the  review
        product.reviews.forEach(review => {
            if(review.user.toString() == req.user.id.toString()){
                review.comment = comment
                review.rating = rating
            }

        })

    }else{
        //creating the review
        product.reviews.push(review);
        product.numOfReviews = product.reviews.length;
    }
    //find the average of the product reviews
    product.ratings = product.reviews.reduce((acc, review) => {
        return review.rating + acc;
    }, 0) / product.reviews.length;
    product.ratings = isNaN(product.ratings)?0:product.ratings;

    await product.save({validateBeforeSave: false});

    res.status(200).json({
        success: true
    })


})

//Get Reviews - api/v1/reviews?id={productId}
exports.getReviews = catchAsyncError(async (req, res, next) =>{
    const product = await Product.findById(req.query.id).populate('reviews.user','name email');

    res.status(200).json({
        success: true,
        reviews: product.reviews
    })
})

//Delete Review - api/v1/review
/* exports.deleteReview = catchAsyncError(async (req, res, next) =>{

    const productId = req.query._id;

    const product = await Product.findOne({ _id: productId });

    console.log(product.reviews)
    
    //filtering the reviews which does match the deleting review id
    const reviews = product.reviews.filter(review => {
       return review._id.toString() !== productId.toString()
    });

    // const reviews = product.reviews;

    //number of reviews 
    const numOfReviews = reviews.length;

    //finding the average with the filtered reviews
    let ratings = reviews.reduce((acc, review) => {
        return review.rating + acc;
    }, 0) / reviews.length;
    ratings = isNaN(ratings)?0:ratings;

    //save the product document
    await Product.findByIdAndUpdate(productId, {
        reviews,
        numOfReviews,
        ratings
    },
    { new: true, runValidators: true }
    )
    res.status(200).json({
        success: true
    })
}); */

exports.deleteReview = catchAsyncError(async (req, res, next) => {
    const productId = req.query._id;
  
    const product = await Product.findOne({ _id: productId });

    console.log(product.reviews)
  
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
  
    const reviewId = req.query.id;

    console.log(reviewId)
  
    // Filtering the reviews which do match the deleting review id
    const reviews = product.reviews.filter((review) => {
      return review._id.toString() !== reviewId.toString();
    });
  
    // Number of reviews
    const numOfReviews = reviews.length;
  
    // Finding the average with the filtered reviews
    let ratings =
      reviews.reduce((acc, review) => {
        return review.rating + acc;
      }, 0) / reviews.length;
    ratings = isNaN(ratings) ? 0 : ratings;
  
    // Save the product document
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        reviews,
        numOfReviews,
        ratings,
      },
      { new: true, runValidators: true }
    );
  
    if (!updatedProduct) {
      return res.status(500).json({
        success: false,
        message: 'Failed to update product',
      });
    }
  
    res.status(200).json({
      success: true,
      message: 'Product reciews updated Successfully'
    });
  });
  


// get admin products  - api/v1/admin/products
exports.getAdminProducts = catchAsyncError(async (req, res, next) =>{
    const products = await Product.find();
    res.status(200).send({
        success: true,
        products
    })
});


/* ========  Products Filter by Color,Sizes,Price ========== */



  /* router.get('/products/price', async (req, res) => { */
 /*  exports.getProductFiler =  async (req, res) => {
    try {
      const { minPrice, maxPrice } = req.query;
  
      // Check if both minPrice and maxPrice are provided
      if (!minPrice || !maxPrice) {
        return res.status(400).json({ message: 'Both minPrice and maxPrice are required' });
      }
  
      // Convert string inputs to numbers
      const minPriceNum = parseFloat(minPrice);
      const maxPriceNum = parseFloat(maxPrice);
  
      // Query MongoDB for products within the price range
      const products = await Product.find({
        price: { $gte: minPriceNum, $lte: maxPriceNum },
      });
  
      res.status(200).json({ products });
    } catch (error) {
      console.error('Error filtering products by price:', error.message);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }; */

  /* router.get('/products', async (req, res) => { */

exports.getProductFiler =  async (req, res) => {
    try {
      const { minPrice, maxPrice, sizes, color } = req.query;
  
      // Build the filter object based on the provided criteria
      const filter = {};
      if (minPrice && maxPrice) {
        filter.price = { $gte: parseFloat(minPrice), $lte: parseFloat(maxPrice) };
      }
      if (sizes) {
        filter.sizes = { $in: sizes.split(',') }; // Assuming sizes is a comma-separated list
      }
      if (color) {
        filter.color = color;
      }
      
  
      // Query the database with the constructed filter
      const filteredProducts = await Product.find(filter);
  
      res.status(200).json({ success: true, data: filteredProducts });
    } catch (error) {
      console.error('Error filtering products:', error);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  };  


  /* router.get('/', async (req, res) => { */
  exports.getProductByCategory =  async (req, res) => {
    try {
        // Check if category filter is provided in query parameters
        const { category } = req.query;
        let products;

        if (category) {
            // If category is provided, filter products by category
            products = await Product.find({ category: category });
            //console.log(products)
        } else {
            // If no category filter is provided, get all products
            products = await Product.find();
        }

        /* res.send(products); */
        res.status(200).json({ success: true, data: products });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};


