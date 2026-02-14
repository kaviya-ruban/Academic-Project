import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../actions/productActions";
import Loader from "./layouts/Loader";
import MetaData from "./layouts/MetaData";
import Product from "./product/Product";
import { toast } from "react-toastify";
import Pagination from "react-js-pagination";
import { Link } from "react-router-dom";
import AdSlider from "./adds/AdSlider";


 

export default function Home() {
  const dispatch = useDispatch();
  const { products, loading, error, productsCount, resPerPage } = useSelector(
    (state) => state.productsState
  );
  const { isAuthenticated } = useSelector((state) => state.authState);
  const [currentPage, setCurrentPage] = useState(1);

  const setCurrentPageNo = (pageNo) => {
    setCurrentPage(pageNo);
  };

  useEffect(() => {
    if (error) {
      return toast.error(error, {
        position: toast.POSITION.BOTTOM_CENTER,
      });
    }

    if (isAuthenticated) {
      dispatch(getProducts(null, null, null, null, currentPage));
    }
  }, [error, dispatch, currentPage, isAuthenticated]);

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <MetaData title={"Buy Best Products"} />

          <section id="products" className="container mt-5">
            {isAuthenticated ? (
              <>
              <div>
      <h1 className="text-2xl font-bold text-center mt-4">Explore Our Products</h1>
      <AdSlider />
    </div>

                {/* 🔹 Products Section */}
                <h1 style={{textAlign:'center', fontStyle:'inherit'}}>Our Products</h1>
                <div className="row">
                  {products &&
                    products.map((product) => (
                      <Product col={4} key={product._id} product={product} />
                    ))}
                </div>
              </>
            ) : (
              <div className="home-front-page">
                <div className="container-fluid px-0">
                  <div style={{ paddingBottom: "60px" }}>
                    <div className="">
                      <div className="text-center border-bottom">
                        <Link to="/" style={{ textDecoration: "none" }}>
                          <h3
                            className="title "
                            style={{
                              fontSize: "40px",
                              height: "50px",
                              color: "black",
                            }}
                          >
                            Vanitha Textiles
                          </h3>
                        </Link>
                      </div>
                      <div className="container">
                        <div className="row mt-5">
                          <div className="text-center">
                            <h4 className="col-lg-12 col-12   fw-bold pt-5 px-lg-5 lh-lg">
                              "Welcome to{" "}
                              <span style={{ color: "rgb(224, 127, 82)" }}>
                                Vanitha Textiles
                              </span>{" "}
                              - Where Style Meets Comfort for Little Ones!
                              Discover our exclusive dress shop specializing in
                              high-quality muslin and cotton outfits for Mens
                              and Womens. Founded by two passionate Man who is
                              proud entrepreneurs, Vanitha Textiles is your
                              go-to destination for adorable and fashion-forward
                              clothing, ensuring your little gentlemen look and
                              feel their best. Explore our collection today and
                              dress your Mens in comfort and style!"
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center text-success">
                      <a href="/login">
                        <h3
                          className="mt-2 fw-bold underline-on-hover"
                          style={{ color: "rgb(224, 127, 82)" }}
                        >
                          Visit Shop!
                        </h3>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {isAuthenticated && productsCount > 0 && productsCount > resPerPage ? (
            <div className="d-flex justify-content-center mt-5">
              <Pagination
                activePage={currentPage}
                onChange={setCurrentPageNo}
                totalItemsCount={productsCount}
                itemsCountPerPage={resPerPage}
                nextPageText={"Next"}
                firstPageText={"First"}
                lastPageText={"Last"}
                itemClass={"page-item"}
                linkClass={"page-link"}
              />
            </div>
          ) : null}
        </Fragment>
      )}
    </Fragment>
  );
}

