import React, { useCallback, useEffect, useState } from 'react'
import {useParams} from "react-router-dom"
 import Summaryapi from '../common';
 import { FaStar } from "react-icons/fa";
 import { FaStarHalf } from "react-icons/fa";
  import displayINRcurrency from "../helpers/displayCurrency"
  import VeticalCardProduct from "../components/verticalCardProduct";
  import CategryWiseProductDisplay from "../components/CategoryWiseProductDispaly"
import { toast } from 'react-toastify';

export default function ProductDetails() {

   const [data,setData]=useState({

     productName:"",
    brandName:" ",
    category:"",
    productImage:[],
    despcription:"",
    price:"",
    sellingPrice:""
   })

   const [review,setReview]=useState("");
   const [getReview,setGetRevie]=useState([]);

   const params=useParams();
 


   const [loading,setLoading]=useState(true);
   const [activeImage,setActiveImage]=useState("");
  const [zoomImageCoordinate,setZoomImageCoordinate]=useState({
    x:0,
    y:0
  });

  const [zoomImage,setZoomImage]=useState(false);

   const productImageListLoading=new Array(4).fill(null);
   


   const reviewonchange=(e)=>{
       setReview(e.target.value);
      
   }

   const  reviewhandler=async(e)=>{
    // console.log("usrl revie",Summaryapi.sendReview.url)
       e.preventDefault();
       const response=await fetch(Summaryapi.sendReview.url,{
        method:Summaryapi.sendReview.method,
        credentials:"include",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify({review,productId:params?.id})
       })
      
       const responseData=await response.json();
        console.log("response", responseData.messsage)
       if(responseData.success){
        toast.success("review successfully")
         setReview(""); 
         fetachAllReview()
       }else{
        toast.error("plese login");
       }

   }
 
    const fetachAllReview=async()=>{
      console.log("params id:", params?.id);
        const response=await fetch(`${Summaryapi.getReview.url}/${params?.id}`,{
          method:Summaryapi.method,
          headers:{
             "content-type":"application/json"
          },
          
        })
       const  reponsedata=await response.json();
         setGetRevie(reponsedata.data)
         console.log("reviw data",reponsedata.data)
    }

    const reviewdelete=async(revieid,userid)=>{

      console.log("review id ",revieid);
      console.log("user id",userid);
        const response= await fetch(Summaryapi.deleteReview.url,{
          method:Summaryapi.deleteReview.method,
          credentials:"include",
          headers:{
            "content-type":"application/json"
          },
          body:JSON.stringify({reviewId:revieid,userid:userid})
        })
        const responseData=await response.json();
        if(responseData.success){
          toast.success(responseData.messsage);
          setGetRevie(prev =>
            prev.filter(item => item._id !== revieid)
           );
        }else{
          toast.error(responseData.message);
        }
    }

 
   const fetchProductDetails=async()=>{
    setLoading(true)
    
    const response=await fetch(Summaryapi.productDetails.url,{
      method:Summaryapi.productDetails.method,
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify({productId:params?.id})
    })
    setLoading(false)
    const dataResponse=await response.json();

    setData(dataResponse?.data)
    setActiveImage(dataResponse?.data?.productImage[0])
   }

 // console.log("data product details",data)


 useEffect(()=>{
   fetchProductDetails();
  fetachAllReview();
 },[ params])


 const handleMouseEnterProduct=async (imageURL)=>{
  setActiveImage(imageURL)
 } 

 const handleZoomImage=useCallback((e)=>{
  setZoomImage(true)
  const {left,top,width,height}=e.target.getBoundingClientRect();
  //console.log("coordinate",left,top,width,height);

   const x=(e.clientX-left)/width
    const y=(e.clientY-top)/height
   setZoomImageCoordinate({
    x,
    y
   })
   
   },[zoomImageCoordinate])



   const handleLeaveZoom=()=>{
      setZoomImage(false)
   }
   



  return (
    <div className='container mx-auto p-4 '>
      <div className='min-h-[200px] flex flex-col  lg:flex-row gap-4'>
        {/*** image*/}
        <div className='h-96 flex flex-col lg:flex-row-reverse gap-4'>

          <div className='h-[300px] w-[300px] lg:h-96 lg:w-96 bg-slate-200 relative p-2'>
             <img src={activeImage} className='h-full w-full object-scale-down mix-blend-multiply' onMouseMove={ handleZoomImage} onMouseLeave={ handleLeaveZoom}/>


                {/** zoom*/}

                {
                zoomImage &&(
                          <div className=' hidden lg:block absolute min-w-[500px] min-h-[400px] bg-slate-200 p-1 -right-[510px] top-0 overflow-hidden'>
                     <div className='w-full h-full  min-w-[500px] min-h-[400px] mix-blend-multiply scale-150'
                      style={{
                      backgroundImage:`url(${activeImage})`,
                      backgroundRepeat:"no-repeat",
                     backgroundPosition:`${zoomImageCoordinate.x*100}% ${zoomImageCoordinate.y*100}%`
                     }}>

                     </div>
                </div>
                )
                
                } 
               

          </div>

          <div className=' h-full'>
            {
              loading ?(
                    <div className='flex gap-2 lg:flex-col overflow-auto scrollbar-none h-full'>
                      {
                         productImageListLoading.map(el=>{
                   return(
                     <div className='h-20 w-20 bg-slate-200 rounded animate-pulse' key={"loadingImage"}>
                      
                    </div>
                   )
                      })
                      }
                      </div>
                
              ):(
                <div className='flex gap-2 lg:flex-col overflow-auto Scrollbar-none h-full'>
                      {
                        data?.productImage?.map((imgURL,index)=>{
                   return(
                     <div className='h-20 w-20 bg-slate-200 rounded p-1' key={imgURL}> 
                       <img src={imgURL} className='w-full h-full  object-scale-down mix-blend-multiply cursor-pointer' onMouseEnter={()=>handleMouseEnterProduct(imgURL)} onClick={()=>handleMouseEnterProduct(imgURL)}/>
                    </div>
                   )
                      })
                      }
                      </div>
              )
            }
          </div>

        </div>
           {/*** details */}
              {
                loading ?(
                   <div className='grid gap-1 w-full '>
               <p className='bg-slate-200  rounded-full inline-block  animate-pulse h-6 w-full lg:h-8'></p>
               <h2 className='text-2xl lg:text-4xl font-medium animate-pulse h-6  lg:h-8 w-full bg-slate-200 rounded-full'></h2>
                 <p className='capitalize text-slate-400 animate-pulse bg-slate-200   lg:h-8 h-6 w-full rounded-full'> </p>
                 <div className=' text-brand-orange bg-slate-200 items-center  h-6   lg:h-8 animate-pulse  gap-1 flex w-full'>
                 
                 </div>
                 
                
                   <div className='flex items-center gap-2 text-2xl lg:text-3xl my-1 font-medium h-6 animate-pulse w-full  lg:h-8'>
                    <p className='text-brand-orange bg-slate-200 w-full  lg:h-8'></p>
                      <p className='text-slate-400 line-through bg-slate-200 w-full  lg:h-8'></p>
                   </div>
                   <div className='flex items-center  gap-3 my-2  lg:h-8'>
                    <button className='bg-slate-200 h-6 rounded animate-pulse w-full  lg:h-8'></button>
                    <button   className='bg-slate-200 h-6 rounded animate-pulse w-full  lg:h-8'></button>
                   </div>

                   <div className='w-full  lg:h-8'>
                     <p className='text-slate-600 font-medium my-1 bg-slate-200 h-6 rounded animate-pulse w-full  lg:h-8'></p>
                     <p className='bg-slate-200 h-10 rounded animate-pulse w-full  lg:h-8'></p>
                   </div>

                  </div>
                ):(
                    <div className='flex flex-col gap-1'>
               <p className='bg-brand-light text-brand-orange px-2 rounded-full inline-block w-fit'>{data?.brandName}</p>
               <h2 className='text-2xl lg:text-4xl font-medium'>{data?.productName}</h2>
                 <p className='capitalize text-slate-400'> {data?.category}</p>
                 <div className='text-brand-orange items-center  gap-1 flex'>
                  <FaStar/>
                   <FaStar/>
                    <FaStar/>
                     <FaStar/>
                     <FaStarHalf />
                 </div>
                 
                
                   <div className='flex items-center gap-2 text-2xl lg:text-3xl my-1 font-medium'>
                    <p className='text-brand-orange'>{displayINRcurrency(data?.sellingPrice)}</p>
                      <p className='text-slate-400 line-through'>{displayINRcurrency(data?.price)}</p>
                   </div>
                   <div className='flex items-center  gap-3 my-2'>
                    <button className=' border-2 border-brand-orange rounded  px-3 py-1  min-w-[100px] text-brand-orange font-medium hover:bg-brand-orange hover:text-white'>Buy</button>
                    <button   className=' border-2 border-brand-orange rounded  px-3 py-1  min-w-[100px]   text-brand-orange font-medium hover:bg-brand-orange hover:text-white'>Add To Cart</button>
                   </div>

                   <div>
                     <p className='text-slate-600 font-medium my-1'>Description :</p>
                     <p>{data?.despcription}</p>
                   </div>
                  {/**reviews  */}
                    
                     <div  className=''>
                      <form className='flex flex-col' onSubmit={reviewhandler}>
                      <label for="comments " className='font-bold  text-brand-orange'>comments  </label>
                      <textarea name='review' type="text" placeholder='write somethings'id='comment '
                       className='w-[300px] h-[100px] border-2 hover:border-brand-navy 
                       transition duration-300 rounded-md p-2 focus:outline-none ' value={review}
                       onChange={reviewonchange}
                        ></textarea>
                      <button className='w-[70px] h-[35px] border-2   rounded-md hover:bg-green-500 hover:text-white transition mt-2'>submit</button>
                      </form>
                      </div>

                     <div> 
                           <h2 className='font-bold'>All Review </h2>
                           <div className='mt-5  grid grid-cols-2 gap-4'>
                          {
                            getReview.map((item)=>(
                             <div key={item._id}> 
                             <div className='border-2 rounded-md  flex flex-col   gap-2 w-[300px] min-h-[90px] '>
                              <h2 className='font-bold'>@{item.userId.name}</h2>
                               <p> {item.review}</p>
                                 <button  onClick={()=> reviewdelete(item._id,item.userId._id)} className='border-none bg-black text-white rounded hover:bg-slate-600 w-[100px]'>Delete</button>
                             
                             </div>
                            
                             </div>
                            ))
                          }
                          </div>
                      </div>
                     
                    {/**reviews  */}
                  </div>
                )
              }
    
      </div>

       {
         data.category &&(
           <CategryWiseProductDisplay  category={data?.category} heading={" Recommended Product"}/>
         )
       }


     

    </div>
  )
}
