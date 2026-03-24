import React, { useEffect, useState } from 'react';
import Header from './Header';
import ProductCard from './ProductCard';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function ProductListing() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesSlug, setCategoriesSlug] = useState([]);
  const [priceto , setPriceTo]=useState('');
  const [filterSorting , setFilterSorting]=useState('');

  const params = useParams();
  const categorySlug = params?.slug || '';

  // set slug from URL
  useEffect(() => {
    if (params.slug) {
      setCategoriesSlug([params.slug]);
    } else {
      setCategoriesSlug([]);
    }
  }, [categorySlug]);

  // Fetch products
  useEffect(() => {

    axios.get('https://www.wscubetech.co/ecommerce-api/products.php', {
      params: {
        limit: 30,
        price_from:0,
        sorting:filterSorting,
        price_to:priceto,
        categories: categoriesSlug.join(',')
      }
    })
    .then((result) => {
      console.log(result.data);
      setProducts(result.data.data || result.data);
    })
    .catch((error) => {
      console.log(error);
    });

  }, [categoriesSlug,priceto,filterSorting]);


  const filterPrice = (price)=>{
     setPriceTo(price.target.value);
    console.log(price.target.value);
  }

  // Fetch categories
  useEffect(() => {

    axios.get('https://www.wscubetech.co/ecommerce-api/categories.php')
    .then((result) => {
      setCategories(result.data.data || result.data);
    })
    .catch((error) => {
      console.log(error);
    });

  }, []);



  // category filter function
  const filterCategories = (slug) => {

    if (categoriesSlug.includes(slug)) {

      const final = categoriesSlug.filter((v) => v !== slug);
      setCategoriesSlug(final);

    } else {

      setCategoriesSlug([...categoriesSlug, slug]);

    }

  };

const sorting=(value)=>{
setFilterSorting(value);


}

  return (
    <>
   

      <div className="container bg-white">
        <div className="search-section">
          <div className="container-fluid container-xl">

            <div className="row main-content ml-md-0">

              {/* SIDEBAR */}
              <div className="sidebar col-md-3 px-0">

                <div className="sidebar__inner">
                  <div className="filter-body">

                    <h2 className="border-bottom filter-title">Categories</h2>

                    <div className="mb-30 filter-options">

                      {categories.map((v, i) => (

                        <div className="custom-control custom-checkbox mb-3" key={i}>

                          <input
                            type="checkbox"
                            className="custom-control-input"
                            id={`cat-${v.id}`}
                            checked={categoriesSlug.includes(v.slug)}
                            onChange={() => filterCategories(v.slug)}
                          />

                          <label className="custom-control-label" htmlFor={`cat-${v.id}`}>
                            {v.name}
                          </label>

                        </div>

                      ))}

                    </div>


                    {/* Price Range */}
                    <h2 className="border-bottom filter-title">Price Range</h2>

                    <div className="mb-3 theme-clr xs2-font d-flex justify-content-between">
                      <span>0</span>
                      <span>{priceto}</span>
                    </div>

                    <div className="mb-30 filter-options">
                      <input type="range" className="form-control-range" onChange={filterPrice} min="0"  max="20000" />
                    </div>


                  </div>
                </div>

              </div>



              {/* PRODUCTS */}
              <div className="content col-md-9">

                <div className="d-flex justify-content-between border-bottom align-items-center">
                  <h2 className="title">Products</h2>
                </div>

                 <div className="filters-actions">

  <div>
    <button className="btn filter-btn d-md-none">
SORT BY
    </button>
  </div>

  <div className="d-flex align-items-center">

    <div className="dropdown position-relative sort-drop">

      <button
        type="button"
        className="btn btn-transparent dropdown-toggle body-clr p-0 py-1 sm-font fw-400 sort-toggle"
        data-bs-toggle="dropdown"
      >
        <span className="d-md-inline-block ml-md-2 font-semibold">
         SORT BY
        </span>
      </button>

      <div className="dropdown-menu dropdown-menu-right p-0 no-caret">

        <button className="dropdown-item" onClick={ ()=>sorting(1)}>
          NAME ASC
        </button>

        <button className="dropdown-item" onClick={ ()=> sorting(2)}>
        NAME DEC
        </button>

        <button className="dropdown-item"  onClick={ ()=> sorting(3)}>
          PRICE ASC
        </button>
           <button className="dropdown-item"  onClick={()=> sorting(4)}>
          PRICE DEC        </button>

      </div>

    </div>

  </div>

</div>
                <div className="row row-grid">

                  {products.length > 0
                    ? products.map((data, index) => (
                        <ProductCard productData={data} key={index} />
                      ))
                    : <p className="text-center">No products found</p>
                  }

                </div>

              </div>


            </div>

          </div>
        </div>
      </div>
    </>
  );
}