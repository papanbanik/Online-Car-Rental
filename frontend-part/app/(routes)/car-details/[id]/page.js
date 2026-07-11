'use client';
import Image from 'next/image';
import Footer from '../../../component/Footer'
import { Navbar } from '../../../component/Navbar';
import { useParams, useRouter } from 'next/navigation';
import { dummyCarData, assets } from '../../../assets/assets';
import {Form, Input, Button, DatePicker} from 'antd'
import dayjs from "dayjs"
const Page = () => {
  const { id } = useParams();
  const router = useRouter();
  const features =[
    "360 Camera",
    "Blutooth",
    "GPS",
    "Heated Seats",
    "Rear View Mirror"
  ]
  const foundcar = dummyCarData.find((car) => car._id === id);
  const currency = process.env.NEXT_PUBLIC_CURRENCY
  const onFinish=(value)=>{
         console.log(value)
  }
  return (
    <>
      <Navbar />

      <div className="px-6 md:px-16 lg:px-24 mt-16">
        <button
          onClick={() => router.push('/cars')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <Image
            src={assets.arrow_icon}
            alt="arrow-icon"
            className="rotate-180"
          />
          Back to all cars
        </button>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Section */}
          <div className="">
            <Image
              src={foundcar.image}
              alt="image"
              className=" max-h-120 rounded-xl"
            />

            <div className="mt-5">
              <h1 className="text-3xl font-bold">
                {foundcar.brand} {foundcar.model}
              </h1>

              <p className="text-gray-500 text-lg">
                {foundcar.category} &bull; {foundcar.year}
              </p>
            </div>

            <hr className="mt-5" />

            <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-5">
              <div className="bg-slate-100 rounded-xl p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition">
                <Image
                  src={assets.fuel_icon}
                  alt="Seats"
                  className="w-8 h-8 mb-3"
                />
                <p className="font-medium text-gray-700">
                  {foundcar.seating_capacity} Seats
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition">
                <Image
                  src={assets.fuel_icon}
                  alt="Fuel"
                  className="w-8 h-8 mb-3"
                />
                <p className="font-medium text-gray-700">
                  {foundcar.fuel_type}
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition">
                <Image
                  src={assets.carIcon}
                  alt="Transmission"
                  className="w-8 h-8 mb-3"
                />
                <p className="font-medium text-gray-700">
                  {foundcar.transmission}
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition">
                <Image
                  src={assets.location_icon}
                  alt="Location"
                  className="w-8 h-8 mb-3"
                />
                <p className="font-medium text-gray-700">
                  {foundcar.location}
                </p>
              </div>
            </div>
          <div className="flex flex-col mt-6  lg:col-span-2 ">
                <h2 className="text-2xl font-semibold mb-4">
                  Description
                </h2>

                <p className="text-gray-600 leading-8">
                  {foundcar.description}
                </p>
              </div>
            <div className='mt-5 grid grid-cols-1 md:grid-cols-2 gap-2 '>
            
                {features.map((item)=>(
                <div key={item} className='flex gap-2'>
                  <Image src={assets.check_icon} alt="check-icon"/>
                  <p>{item}</p>
                </div>
                ))}
            </div>
          </div>

          <Form layout="vertical" onFinish={onFinish} className='h-200 rounded-xl shadow-lg !p-10'>
            <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold mb-10'>{currency}{foundcar.pricePerDay}<span className='text-base text-gray-400 font-normal'>per day</span></p>
            <Form.Item
            label={<span className='text-xl'>Pickup Date</span>}
            name="pickup-date"
            rules={[
                { required: true,
                  message: "Please select a date"
                },
                ]}
             >
             <DatePicker 
                   format="YY/MM/DD"
                   initialValues="dayjs()"
                   disabledDate={(current)=> current && current< dayjs().startOf("day")}
                   className="w-full !p-3"/>    
             </Form.Item>
             <Form.Item 
               label={<span className='text-xl'>Return Date</span>}
                name="return-date"
                rules={[
                  {required:true,
                    message: "Please input return date"
                  }
                ]}>
               <DatePicker
                 className="w-full"
                 format="YY/MM/DD"
                 initialValues={dayjs().add(3,"day")}
                 disabledDate={(current)=> current && current < dayjs().startOf("day")}
                  /> 
              </Form.Item>
              <Button className="w-full !p-5" htmlType="submit" type="primary">Book Now</Button>
          </Form>
        </div>
      </div>

     <Footer/>
    </>
  );
};

export default Page;