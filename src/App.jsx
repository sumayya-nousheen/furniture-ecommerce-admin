import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/pages/Login";
import Layout from "./components/common/Layout";
import Dashboard from "./components/pages/Dashboard";
import UserView from "./components/pages/user/UserView";
import ContactEnquiry from "./components/pages/enquirys/ContactEnquiry";
import Newsletters from "./components/pages/enquirys/Newsletters";
import AddColors from "./components/pages/colors/AddColors";
import ViewColors from "./components/pages/colors/ViewColors";
import ParentCategorys from "./components/pages/Material/AddMaterial";
import AddMaterial from "./components/pages/Material/AddMaterial";
import ViewMaterial from "./components/pages/Material/ViewMaterial";
import AddCategory from "./components/pages/parentcategory/AddCategory";
import ViewCategory from "./components/pages/parentcategory/ViewCategory";
import AddSubCategory from "./components/pages/subcategory/AddSubCategory";
import ViewSubCategory from "./components/pages/subcategory/ViewSubCategory";
import AddProduct from "./components/pages/product/AddProduct";
import ViewProduct from "./components/pages/product/ViewProduct";
import AddWhyChooseUs from "./components/pages/whychooseus/AddWhyChooseUs";
import ViewWhyChooseUs from "./components/pages/whychooseus/ViewWhyChooseUs";
import Order from "./components/pages/order/Order";
import AddSlider from "./components/pages/sliders/AddSlider";
import ViewSlider from "./components/pages/sliders/ViewSlider";
import AddCountry from "./components/pages/country/AddCountry";
import ViewCountry from "./components/pages/country/ViewCountry";
import AddTestimonial from "./components/pages/testimonials/AddTestimonial";
import ViewTestimonial from "./components/pages/testimonials/ViewTestimonial";
import AddFaq from "./components/pages/faqs/AddFaq";
import ViewFaq from "./components/pages/faqs/ViewFaq";
import Profile from "./components/pages/profiles/Profile";
import CompanyProfile from "./components/pages/profiles/CompanyProfile";
import ChangePassword from "./components/pages/profiles/ChangePassword";
import AddSubSubCategorys from "./components/pages/subsubCategorys/AddSubSubCategorys";
import ViewSubSubCategorys from "./components/pages/subsubCategorys/ViewSubSubCategorys";
import ViewOrder from './components/pages/order/ViewOrder'

function App() {


  return (
    <>

      <BrowserRouter>

        <Routes>
          <Route element={<Layout />}>
            <Route path='/order/:id' element={<ViewOrder />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="user">
              <Route path="view" element={<UserView />} />
            </Route>

            <Route path="enquirys">
              <Route path="contactenquiry" element={<ContactEnquiry />} />
              <Route path="newsletters" element={<Newsletters />} />
            </Route>


            <Route path="colors">
              <Route path="addcolors" element={<AddColors />} />
              <Route path="edit/:id" element={<AddColors />} />

              <Route path="viewcolors" element={<ViewColors />} />
            </Route>

            <Route path="material">
              <Route path="addmaterial" element={<AddMaterial />} />
              <Route path="edit/:id" element={<AddMaterial />} />
              <Route path="viewmaterial" element={<ViewMaterial />} />
            </Route>

            <Route path="parentcategory">
              <Route path="addcategory" element={<AddCategory />} />
              <Route path="edit/:id" element={<AddCategory />} />
              <Route path="viewcategory" element={<ViewCategory />} />
            </Route>
            <Route path="subsubCategorys">
              <Route path="addsubsubcategory" element={<AddSubSubCategorys />} />
              <Route path="edit/:id" element={<AddSubSubCategorys />} />
              <Route path="viewsubsubcategory" element={<ViewSubSubCategorys />} />
            </Route>

            <Route path="subcategory">
              <Route path="addsubcategory" element={<AddSubCategory />} />

              <Route path="details/:id" element={<AddSubCategory />} />
              <Route path="viewsubcategory" element={<ViewSubCategory />} />
            </Route>


            <Route path="product">
              <Route path="addproduct" element={<AddProduct />} />
              <Route path="viewproduct" element={<ViewProduct />} />
              <Route path="edit/:id" element={<AddProduct />} />
            </Route>

            <Route path="whychooseus">
              <Route path="addwhychooseus" element={<AddWhyChooseUs />} />
              <Route path="viewwhychooseus" element={<ViewWhyChooseUs />} />
            </Route>

            <Route path="order">
              <Route path="order" element={<Order />} />

            </Route>
            <Route path="sliders">
              <Route path="addslider" element={<AddSlider />} />
              <Route path="addslider/:id" element={<AddSlider />} />
              <Route path="viewslider" element={<ViewSlider />} />
            </Route>

            <Route path="country">
              <Route path="addcountry" element={<AddCountry />} />
              <Route path="edit/:id" element={<AddCountry />} />
              <Route path="viewcountry" element={<ViewCountry />} />
            </Route>

            <Route path="testimonials">
              <Route path="addtestimonial" element={<AddTestimonial />} />
              <Route path="addtestimonial/:id" element={<AddTestimonial />} />
              <Route path="viewtestimonial" element={<ViewTestimonial />} />
            </Route>

            <Route path="faqs">
              <Route path="addfaq" element={<AddFaq />} />

              <Route path="edit/:id" element={<AddFaq />} />
              <Route path="viewfaq" element={<ViewFaq />} />
            </Route>

            <Route path="profiles">
              <Route path="profile" element={<Profile />} />
              <Route path="changepassword" element={<ChangePassword />} />
              <Route path="companyprofile" element={<CompanyProfile />} />
            </Route>




          </Route>

          <Route path="/" element={<Login />} />

        </Routes>


      </BrowserRouter>

    </>

  )
}

export default App
