import React from 'react'
import { TbUserSquare } from "react-icons/tb";
import { IoNotificationsOutline } from "react-icons/io5";
import { RiHome6Line } from "react-icons/ri";
import { TbPigMoney } from "react-icons/tb";
import { IoIosArrowForward } from "react-icons/io";
import { GrGift } from "react-icons/gr";
import { BsEmojiSmile } from "react-icons/bs";
import { FaCircleCheck } from "react-icons/fa6"
import { FaCircleUser } from "react-icons/fa6"
import { FaVault } from "react-icons/fa6"
import { FaHeadphones } from "react-icons/fa6"
import { PiHandWithdrawFill } from "react-icons/pi";
import { FaMoneyBills } from "react-icons/fa6"
import { FaPhoneFlip } from "react-icons/fa6"
import { FaChartLine } from "react-icons/fa6";
import { FaLightbulb } from "react-icons/fa6"
import { FaCoins } from "react-icons/fa6"
import { FaSimCard } from "react-icons/fa6"
import { FaHandHoldingDollar } from "react-icons/fa6"
import { FaCalendarCheck } from "react-icons/fa6"
import { FaIcons } from "react-icons/fa6"
import { FaUsers } from "react-icons/fa6"
import { IoMdQrScanner } from "react-icons/io"
import { RiBankFill } from "react-icons/ri";


const Dashboard = () => {
    return (
        <div className='h-[100vh] w-[screen] '>
            {/* top */}
            <div className=' h-[10vh] grid grid-cols-2'>
                <div className="left flex justify-start items-center gap-3 pl-3 bg-white">
                    <div className='profileImage h-10 w-10 bg-purple-500 rounded-full'><FaCircleUser className='text-[2.5rem] px-1 text-white' /></div>
                    <div className="profileName">
                        <h1 className='text-sm font-bold'>Hello, OBI</h1>
                        <h1 className='text-sm'>Welcome, let's make payment</h1>
                    </div>
                </div>
                <div className="right bg-white flex justify-end items-center gap-5 px-5">
                    <div className='h-10 w-10  cursor-pointer focus:bg-gray-200   rounded-full flex justify-center items-center text-[2rem]'>
                        <button className='focus:bg-gray-200 p-2 hover:bg-gray-200 rounded-full'>
                            <FaHeadphones />
                        </button>
                    </div>
                    <div className='h-10 w-10 hover:bg-gray-200 cursor-pointer focus: rounded-full flex justify-center items-center text-[2rem]'>

                        <button className='focus:bg-gray-200 p-2 hover:bg-gray-200 rounded-full'>
                            <IoMdQrScanner />
                        </button>
                    </div>
                    <div className='h-10 w-10 hover:bg-gray-200 cursor-pointer focus: rounded-full flex justify-center items-center text-[2rem]'>

                        <button className='focus:bg-gray-200 p-2 hover:bg-gray-200 rounded-full'>
                            <IoNotificationsOutline />
                        </button>
                    </div>
                </div>
            </div>

            {/* middle */}
            <div className='bg-blue-100 h-[80vh] grid grid-cols-2'>
                <div className="left mt-[2rem] h-[13vh] rounded-l-[9px] flex justify-start items-center px-3 ml-3.5 bg-green-600">
                    <p className='flex relative bottom-5 items-center text-white gap-2'><FaCircleCheck />Available Balance</p>
                    <p className='text-[2rem] relative right-[9rem] mt-9 text-white'>****</p>
                </div>
                <div className="right mt-[2rem] rounded-r-[9px] h-[13vh] bg-green-600 flex justify-end mr-3.5">
                    <p className='text-white relative left-16 mt-2'>Transaction History</p>
                    <p className='mt-[2.3rem] bg-white h-[2rem] relative right-8 rounded-3xl text-green-600 font-semibold'>+ Add Money</p>
                </div>
                <div className="mid1 gap-[12rem] ml-[1.4rem] bg-red-500 h-[15vh] w-[90vw] rounded-2xl items-center flex flex-col font-semibold  relative top-[-6rem]">

<div className='grid grid-cols-3 bg-yellow-500 w-[inherit]'>
    <button className='py-2 cursor-pointer  h-[100%] w-[100%] flex flex-col justify-center items-center'>
                        <FaCircleUser className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                        <h1>ToOpay</h1>
                    </button>
                    <button className='cursor-pointer h-[100%] w-[100%] flex flex-col justify-center items-center'>
                        <RiBankFill className='bg-green-100 p-2 text-green-700 text-[2.5rem]  rounded-[0.5rem]' />
                        <h1>ToBank</h1>
                    </button>
                    <button className='cursor-pointer relative  h-[100%] w-[100%] flex flex-col justify-center items-center'>
                        <FaMoneyBills className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                        <h1>Withdraw</h1>
                    </button>

</div>
                    



                    <div className="mid2 bg-white h-[25vh] w-[90vw] rounded-2xl px-2 grid grid-cols-4 relative  top-[-8rem]">
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaPhoneFlip className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Airtime</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaSimCard className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Data</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaCoins className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Spend & Save</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaLightbulb className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Electricity</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaHandHoldingDollar className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Financial</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaUsers className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Invitation</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaCalendarCheck className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>Check-in</h1>
                        </button>
                        <button className='cursor-pointer ml-[2.3rem] h-[100%] w-[100%] flex flex-col py-2 items-center relative left-[-3rem]'>
                            <FaIcons className='bg-green-100 p-2 text-green-700 text-[2.5rem] rounded-[0.5rem]' />
                            <h1>More</h1>
                        </button>
                    </div>

                </div>
            </div>

            {/* footer*/}

            <div className='h-[10vh] grid grid-cols-5'>
                {/* one icon */}
                <button className='h-[100%] w-[100%] flex flex-col justify-center items-center'>
                    <RiHome6Line className='text-[1.5rem]' />
                    <h1>Home</h1>
                </button>
                {/* one icon */}
                <button className='h-[100%] w-[100%] flex flex-col justify-center items-center'>
                    <TbPigMoney className='text-[1.5rem]' />
                    <h1>Rewards</h1>
                </button>
                {/* one icon */}
                <button className='h-[100%] w-[100%] flex flex-col justify-center items-center'>
                    <FaChartLine className='text-[1.5rem]' />
                    <h1>Finance</h1>
                </button>
                {/* one icon */}
                <button className='h-[100%] w-[100%] flex flex-col justify-center items-center'>
                    <GrGift className='text-[1.5rem]' />
                    <h1>Cards</h1>
                </button>

                {/* one icon */}
                <button className='h-[100%] w-[100%] flex flex-col justify-center items-center'>
                    <BsEmojiSmile className='text-[1.5rem]' />
                    <h1>Me</h1>
                </button>


            </div>

        </div>
    )
}

export default Dashboard