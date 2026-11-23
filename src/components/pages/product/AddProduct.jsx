import React, { useEffect } from 'react'
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { Link } from 'react-router-dom';
import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function AddProduct() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  console.log("API BASE URL:", apiBaseUrl)
  let [parentCategory, setParentCategory] = useState([])
  let [subCategoryData, setSubCategoryData] = useState([])
  let [subsubCategoryData, setSubsubCategoryData] = useState([])
  let [materialData, setMaterialData] = useState([])
  let [colorData, setColorData] = useState([])
  let [productImage, setProductImage] = useState(null)
  let [backImage, setBackImage] = useState(null)
  let [galleryImages, setGalleryImages] = useState([])
  let [description, setDescription] = useState('')
  let [editData, setEditData] = useState(null)
  let [materialId, setMaterialId] = useState('')




  let [imagePreview, setImageView] = useState('')
  let [backImagePreview, setBackImagePreview] = useState('')
  let [galleryPreview, setGalleryPreview] = useState([])





  let getParents = () => {
    axios.get(`${apiBaseUrl}product/parent`)
      .then((res) => {
        console.log("Parent API Response:", res.data)
        setParentCategory(res.data.data)
      })
      .catch((err) => {
        console.log("Parent API Error:", err)
      })
  }

  let getSubCategory = (event) => {
    let parentId = event.target.value
    axios.get(`${apiBaseUrl}product/sub-category/${parentId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setSubCategoryData(finalRes.data)
      })
  }


  let getSubsubCategory = (event) => {
    let subCartId = event.target.value
    axios.get(`${apiBaseUrl}product/sub-sub-category/${subCartId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setSubsubCategoryData(finalRes.data)
      })
  }


  let editgetSubCategory = (parentId) => {

    axios.get(`${apiBaseUrl}product/sub-category/${parentId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setSubCategoryData(finalRes.data)
      })
  }


  let editgetSubsubCategory = (subCartId) => {

    axios.get(`${apiBaseUrl}product/sub-sub-category/${subCartId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setSubsubCategoryData(finalRes.data)
      })
  }




  let getMaterial = (event) => {

    axios.get(`${apiBaseUrl}product/material`)
      .then((res) => res.data)
      .then((finalRes) => {
        setMaterialData(finalRes.data)
      })
  }

  let getColors = (event) => {

    axios.get(`${apiBaseUrl}product/color`)
      .then((res) => res.data)
      .then((finalRes) => {
        setColorData(finalRes.data)
      })
  }

  let handleProduct = (e) => {
    e.preventDefault()

    let formData = new FormData(e.target)

    for (let [key, value] of formData.entries()) {
      console.log(key, value)
    }

    axios.post(`${apiBaseUrl}product/create`, formData)
      .then((res) => res.data)
      .then((finalRes) => {
        // if (finalRes.status) {
        // iziToast.show({
        //   title: "Success",
        //   message: finalRes.message,
        //  position: "topRight",
        // color: 'green'
        // })
        // navigate('/parentcategory/viewcategory')

        // }

        //  else {
        // iziToast.error({
        //    title: 'Error',
        //   message: finalRes.error.name,
        //   position: 'topRight'
        //});
        // }




      })
    // .catch((err) => {
    //     console.log(err.response?.data)
    // })
  }

  let { id } = useParams()

  useEffect(() => {
    if (id) {
      axios.get(`${apiBaseUrl}product/details/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          console.log("EDIT MATERIAL:", finalRes.data.material)
          setEditData(finalRes.data)

          setMaterialId(finalRes.data.material?._id || '')



          if (finalRes.data.image) {
            setImageView(
              `${finalRes.path}${finalRes.data.image}`
            )
          }

          if (finalRes.data.backImage) {
            setBackImagePreview(
              `${finalRes.path}${finalRes.data.backImage}`
            )
          }

          if (finalRes.data.gallery) {
            setGalleryPreview(
              finalRes.data.gallery.map(
                (img) => `${finalRes.path}${img}`
              )
            )
          }

        })
    } else {
      setEditData(null)
      setImageView('')
      setBackImagePreview('')
      setGalleryPreview([])

    }



  }, [id])




  useEffect(() => {
    getParents()
    getMaterial()
    getColors()
  }, [])

  useEffect(() => {
    if (editData?.material?._id && materialData.length > 0) {
      setMaterialId(editData.material._id)
    }
  }, [editData, materialData])


  return (
    <form onSubmit={handleProduct}>
      <div className='p-2 m-8  font-bold text-[16px] border-b border-gray-300'>
        <span className='text-gray-800 hover:text-blue-600'><Link to='/dashboard'>Home /</Link></span>
        <span className='text-gray-800 hover:text-blue-600'>Product  / </span>
        <span className='text-gray-600'> Add </span>
      </div>

      <div className='grid grid-cols-3 gap-4 border border-gray-300 p-2'>
        <div className='space-y-3'>
          <h1 className='pt-2 font-semibold text-[15px] '>Product Image</h1>
          <input
            type="file"
            name="productImage"
            id="productImage"
            className="hidden"
            accept="image/*"
            onChange={(e) => setProductImage(e.target.files[0])}
          />

          <label
            htmlFor="productImage"
            className="border-2 border-gray-300 border-dashed w-full h-42 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500"
          >
            {
              productImage ? (
                <img
                  src={URL.createObjectURL(productImage)}
                  alt="Product Preview"
                  className="w-full h-full object-contain"
                />
              ) : imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Old Product Preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <>
                  <FaCloudUploadAlt className="text-gray-300 text-4xl mb-4" />

                  <p className="text-2xl text-gray-300">
                    Drag and drop
                  </p>
                </>
              )
            }
          </label>

          <h1 className=' font-semibold text-[15px] '>Back Image</h1>
          <input
            type="file"
            name="backImage"
            id="backImage"
            className="hidden"
            accept="image/*"
            onChange={(e) => setBackImage(e.target.files[0])}
          />

          <label
            htmlFor="backImage"
            className="border-2 border-gray-300 border-dashed w-full h-42 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500"
          >
            {
              backImage ? (
                <img
                  src={URL.createObjectURL(backImage)}
                  alt="Back Preview"
                  className="w-full h-full object-contain"
                />
              ) : backImagePreview ? (
                <img
                  src={backImagePreview}
                  alt="Old Back Preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <>
                  <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                  <p className="text-2xl text-gray-300">
                    Drag and drop
                  </p>
                </>
              )
            }
          </label>


          <div>
            <h1 htmlFor="" className='pt-2 font-semibold text-[15px]'>Gallery Image</h1>
            <input
              type="file"
              name="galleryImage"
              id="galleryImage"
              className="hidden"
              accept="image/*"
              multiple
              onChange={(e) => setGalleryImages([...e.target.files])}
            />

            <label
              htmlFor="galleryImage"
              className="border-2 border-gray-300 border-dashed w-full min-h-42 flex flex-wrap justify-center items-center gap-2 cursor-pointer hover:border-blue-500 p-2"
            >
              {
                galleryImages.length > 0 ? (
                  galleryImages.map((image, index) => (
                    <img
                      key={index}
                      src={URL.createObjectURL(image)}
                      alt={`Gallery Preview ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-md"
                    />
                  ))
                ) : galleryPreview.length > 0 ? (
                  galleryPreview.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Old Gallery Preview ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-md"
                    />
                  ))
                ) : (
                  <>
                    <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                    <p className="text-2xl text-gray-300">
                      Drag and drop
                    </p>
                  </>
                )
              }
            </label>
          </div>
        </div>
        <div className='space-y-3 font-semibold'>
          <label className='block mt-7 text-[15px]' htmlFor="">Product Name</label>
          <div className='border border-gray-300 rounded-md'>
            <input
              defaultValue={editData?.name}
              name="name"
              className='p-2'
              type="text"
              placeholder="Product Name"
            />
          </div>
          <label htmlFor="" className='block mt-7 text-[15px]'>Order</label>
          <div className='border border-gray-300 rounded-md '>
            <input
              defaultValue={editData?.order}
              type="number"
              name="order"
              id="order"
              placeholder="Order Number"
              className="p-2"
            />
          </div>
          <label htmlFor="stocks" className='block mt-7 text-[15px]'>
            Total In Stocks
          </label>

          <div className='border border-gray-300 rounded-md'>
            <input
              type="number"
              name="stocks"
              id="stocks"
              defaultValue={editData?.stocks}
              placeholder="Enter Stock Quantity"
              className='p-2 w-full'
            />
          </div>
          <label htmlFor="subCategory" className='block mt-7 text-[15px]'>Select sub Category
          </label>
          <div className='border border-gray-300 rounded-md'>



            <select onChange={getSubsubCategory} name="subCategory" id="subCategory" className='w-full p-2 text-gray-500'>
              {
                subCategoryData.map((obj) => {

                  return (
                    <option
                      key={obj._id}
                      value={obj._id}

                    >
                      {obj.name}
                    </option>
                  )

                })
              }
            </select>


          </div>

          <label htmlFor="material" className='block mt-7 text-[15px]'>
            Select Material
          </label>

          <div className='border border-gray-300 rounded-md'>

            <select
              name="material"
              id="material"
              value={materialId}
              onChange={(e) => setMaterialId(e.target.value)}
              className='w-full p-2 text-gray-500'
            >
              <option value="">Select Material</option>

              {materialData.map((obj) => {
                return (
                  <option
                    key={obj._id}
                    value={obj._id}
                  >
                    {obj.name}
                  </option>
                )
              })}
            </select>

          </div>
          <label htmlFor="productType" className='block mt-7 text-[15px]'>Select Prodcut Type</label>
          <div className='border border-gray-300 rounded-md'>
            <select name="productType" id="productType" className='w-full p-2 text-gray-500'>
              <option value="">Nothing Selected</option>
              <option selected={editData?.productType == "Featured"} value="Featured">Featured</option>
              <option selected={editData?.productType == "New Arrivals"} value="New Arrivals">New Arrivals</option>
              <option selected={editData?.productType == "On Sale"} value="On Sale">On Sale</option>
            </select>
          </div>

          <label htmlFor="actualPrice" className='block mt-7 text-[15px]'>Actual Price</label>
          <div className='border border-gray-300 rounded-md'>
            <input
              defaultValue={editData?.actualPrice}
              name="actualPrice"
              id="actualPrice"
              className='p-2'
              type="number"
              placeholder="Actual Price"
            />
          </div>
        </div>


        <div className='space-y-3 font-semibold'>
          <label className='block mt-7 text-[15px]' htmlFor="parent">Select Parent Category</label>
          <div className='border border-gray-300 rounded-md'>
            <select onChange={getSubCategory} name="parent" id="parent" className='w-full p-2 text-gray-500'>
              {
                parentCategory.map((parent) => {

                  return (
                    <option
                      selected={editData?.parent._id == parent._id}
                      key={parent._id}
                      value={parent._id}

                    >
                      {parent.name}
                    </option>
                  )

                })
              }
            </select>

          </div>

          <label htmlFor="subsubCategory" className='block mt-7 text-[15px]'>Select Sub Sub Category
          </label>
          <div className='border border-gray-300 rounded-md'>
            <select name="subsubCategory" id="subsubCategory" className='w-full p-2 text-gray-500'>
              {
                subsubCategoryData.map((obj) => {

                  return (
                    <option
                      key={obj._id}
                      value={obj._id}

                    >
                      {obj.name}
                    </option>
                  )

                })
              }

            </select>
          </div>
          <label htmlFor="color" className='block mt-7 text-[15px]'>Select Color</label>
          <div className='border border-gray-300 rounded-md'>
            <select name="color[]" multiple id="color" className='w-full p-2 text-gray-500'>
              <option value="">Nothing Selected</option>
              {
                colorData.map((obj) => {

                  return (
                    <option
                      selected={editData?.color.find((editObj) => editObj._id == obj._id) ? true : false}
                      key={obj._id}
                      value={obj._id}

                    >
                      {obj.name}
                    </option>
                  )

                })
              }
            </select>
          </div>


          <label
            htmlFor="bestSelling"
            className='block mt-7 text-[15px]'
          >
            Is Best Selling
          </label>

          <div className='border border-gray-300 rounded-md'>
            <select
              name="bestSelling"
              id="bestSelling"
              className='w-full p-2 text-gray-500'
            >
              <option value="">Nothing Selected</option>
              <option selected={editData?.bestSelling == true ? true : false} value="true">Yes</option>
              <option selected={editData?.bestSelling == false ? true : false} value="false">No</option>
            </select>
          </div>


          <label htmlFor="salePrice" className='block mt-7 text-[15px]'>Sale Price</label>
          <div className='border border-gray-300 rounded-md'>
            <input
              defaultValue={editData?.salePrice}
              name="salePrice"
              id="salePrice"
              className='p-2'
              type="number"
              placeholder="Sale Price"
            />
          </div>
        </div>


      </div>
      <div className='max-w-[1320px] mx-auto mt-7 '>
        <label htmlFor="description" className='font-semibold mb-2 block text-[15px]'>Description</label>
        <ReactQuill
          value={description}
          onChange={setDescription}
        />

        <input
          type="hidden"
          defaultValue={editData?.description}
          name="description"
          value={description}
        />

        <button
          type="submit"
          className='mr-6 mt-6 mb-6 bg-purple-700 px-3 py-2 text-white rounded-md'
        >
          Add Product
        </button>
      </div>
    </form>

  )
}
