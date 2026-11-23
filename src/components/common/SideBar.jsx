import React, { useState } from 'react'
import { RiDashboard3Line } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { LuTarget } from "react-icons/lu";
import { LuDroplets } from "react-icons/lu";
import { BsChatDots } from "react-icons/bs";
import { LuExpand } from "react-icons/lu";
import { RiRadioButtonLine } from "react-icons/ri";
import { RiMenuLine } from "react-icons/ri";
import { RiShoppingBagLine } from "react-icons/ri";
import { LuHistory } from "react-icons/lu";
import { RiFileEditFill } from "react-icons/ri";
import { LuSlidersHorizontal } from "react-icons/lu";
import { RiSendPlaneFill } from "react-icons/ri";
import { RiUserReceived2Line } from "react-icons/ri";
import { RiFileCopy2Fill } from "react-icons/ri";
import { LuFiles } from "react-icons/lu";
import { IoIosArrowUp } from "react-icons/io";
import { Link } from "react-router-dom";



export default function SideBar() {

    let [menu, setMenu] = useState(0)
    return (
        <div className='h-screen font-semibold overflow-y-scroll'>
            <figure className='border-b-1 py-4'>
                <img className='mx-auto w-[120px]' src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" />
            </figure>

            <ul>
                <li className='flex items-center p-2 gap-2 text-[14px]'><RiDashboard3Line />
                    <Link to={'/dashboard'}>Dashboard

                    </Link>
                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(1)} className='flex items-center p-2 gap-2 cursor-pointer text-[15px]'>
                        <FaRegUser />
                        User
                        {
                            menu == 1 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>

                    {menu == 1 &&
                        <ul className='flex gap-2 p-1 items-center bg-white text-[14px]'><RiRadioButtonLine />
                            <li><Link to={'/user/view'}> View User</Link></li>
                        </ul>

                    }

                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(2)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <BsChatDots />
                        Enquiry
                        {
                            menu == 2 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }


                    </button>
                    {menu == 2 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/enquirys/contactenquiry'}>Contact Enquiry</Link> </li>
                        </ul>
                    }
                    {menu == 2 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/enquirys/newsletters'}>Newsletters</Link></li>
                        </ul>

                    }

                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(3)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <LuDroplets />
                        Color

                        {
                            menu == 3 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>
                    {menu == 3 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/colors/addcolors'}>Add Colors</Link> </li>
                        </ul>
                    }

                    {menu == 3 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/colors/viewcolors'}>View Color</Link> </li>
                        </ul>
                    }



                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(4)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <LuExpand />
                        Materials

                        {
                            menu == 4 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>


                    {menu == 4 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/material/addmaterial'}>Add Material</Link> </li>
                        </ul>
                    }

                    {menu == 4 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/material/viewmaterial'}>View Material</Link> </li>
                        </ul>
                    }



                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(5)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiMenuLine />
                        Parent Category

                        {
                            menu == 5 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>

                    {menu == 5 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>

                                <Link to={'/parentcategory/addcategory'}>Add Category</Link> </li>
                        </ul>
                    }

                    {menu == 5 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/parentcategory/viewcategory'}> View Category</Link>
                            </li>
                        </ul>
                    }



                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(6)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiMenuLine />
                        Sub Category

                        {
                            menu == 6 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>

                    {menu == 6 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/subcategory/addsubcategory'}> Add Sub Category</Link></li>
                        </ul>
                    }
                    {menu == 6 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/subcategory/viewsubcategory'}>View Sub Category</Link>
                            </li>
                        </ul>
                    }



                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(7)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiMenuLine />
                        Sub Sub Category

                        {
                            menu == 7 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>

                    {menu == 7 &&
                        <ul className='flex gap-2 p-1 bg-white items-center '><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/subsubCategorys/addsubsubcategory'}>Add Sub sub Category </Link>  </li>
                        </ul>
                    }
                    {menu == 7 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/subsubCategorys/viewsubsubcategory'}> View Sub sub Category</Link>
                            </li>
                        </ul>
                    }



                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(8)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiShoppingBagLine />
                        Product

                        {
                            menu == 8 ?
                                <IoIosArrowUp className='absolute right-2 text-[17px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[17px]' />
                        }
                    </button>
                    {menu == 8 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/product/addproduct'}> Add Product</Link></li>
                        </ul>
                    }
                    {menu == 8 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/product/viewproduct'}> View Product</Link>
                            </li>
                        </ul>
                    }



                </li>
                <li className="relative">

                    <button
                        onClick={() => setMenu(menu === 9 ? 0 : 9)}
                        className="flex w-full items-center gap-2 p-2 cursor-pointer text-[14px]"
                    >
                        <LuHistory />

                        Why Choose Us

                        {menu === 9 ? (
                            <IoIosArrowUp className="absolute right-2 text-[20px]" />
                        ) : (
                            <MdKeyboardArrowDown className="absolute right-2 text-[20px]" />
                        )}
                    </button>

                    {menu === 9 && (
                        <ul className="bg-white text-[14px]">

                            <li className="flex items-center gap-2 p-2">
                                <RiRadioButtonLine />

                                <Link to="/whychooseus/AddWhyChooseUs">
                                    Add Why Choose Us
                                </Link>
                            </li>

                            <li className="flex items-center gap-2 p-2">
                                <RiRadioButtonLine />

                                <Link to="/whychooseus/ViewWhyChooseUs">
                                    View Why Choose Us
                                </Link>
                            </li>

                        </ul>
                    )}

                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(10)} className='text-[14px] flex items-center p-2 gap-2 cursor-pointer'>
                        <RiFileEditFill />
                        Orders

                        {
                            menu == 10 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>

                    {menu == 10 &&
                        <ul className='flex gap-2 p-1 items-center bg-white text-[14px]'><RiRadioButtonLine />
                            <li>
                                <Link to={'/order/Order'}>Order</Link> </li>
                        </ul>
                    }
                </li>

                <li className=' relative'>
                    <button onClick={() => setMenu(11)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <LuSlidersHorizontal />
                        Slider

                        {
                            menu == 11 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>

                    {menu == 11 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/sliders/addslider'}> Add Slider</Link></li>
                        </ul>
                    }
                    {menu == 11 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/sliders/viewslider'}> View Slider</Link>
                            </li>
                        </ul>
                    }



                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(12)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiSendPlaneFill />
                        Country

                        {
                            menu == 12 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>
                    {menu == 12 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/country/addcountry'}>Add Country</Link> </li>
                        </ul>
                    }
                    {menu == 12 &&
                        <ul className='flex gap-2 p-1 bg-white items-center text-[14px]'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/country/viewcountry'}>View Country</Link>
                            </li>
                        </ul>
                    }



                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(13)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiUserReceived2Line />
                        Testimonials

                        {
                            menu == 13 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>

                    {menu == 13 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/testimonials/addtestimonial'}>Add Testimonials</Link> </li>
                        </ul>
                    }

                    {menu == 13 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/testimonials/viewtestimonial'}>View Testimonials</Link>
                            </li>
                        </ul>
                    }


                </li>



                <li className=' relative'>
                    <button onClick={() => setMenu(14)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <LuFiles />
                        Faqs

                        {
                            menu == 14 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }
                    </button>
                    {menu == 14 &&

                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center'>
                                <Link to={'/faqs/addfaq'}>Add Faq</Link> </li>
                        </ul>
                    }
                    {menu == 14 &&
                        <ul className='flex gap-2 p-1 bg-white items-center'><RiRadioButtonLine />
                            <li className=' gap-2 p-1 items-center text-[14px]'>
                                <Link to={'/faqs/viewfaq'}> View Faq</Link>
                            </li>
                        </ul>
                    }



                </li>


                <li className=' relative'>
                    <button onClick={() => setMenu(15)} className='flex items-center p-2 gap-2 cursor-pointer text-[14px]'>
                        <RiFileCopy2Fill />
                        Terms & Conditions


                        {
                            menu == 15 ?
                                <IoIosArrowUp className='absolute right-2 text-[20px]' />
                                :
                                <MdKeyboardArrowDown className='absolute right-2 text-[20px]' />
                        }


                    </button>

                </li>
            </ul>
        </div>
    )
}
