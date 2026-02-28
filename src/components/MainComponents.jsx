import '../App.css';
import Bg from '../assets/mainBg.webp';
import GitHubIcon from "@mui/icons-material/GitHub";

export default function MainComponents(){
    return(
        <>
            <section className='w-full mt-24'>
                <div className='w-full relative'>
                    <div className='w-full'>
                        <img src={Bg} alt="webp" className='w-[90%] h-160 bgMain img' />
                    </div>
                    <div className='w-full absolute top-0'>
                        <div className='w-[60%] mt-15 marMain grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 m-auto phoneWidth'>
                            <div className='w-full'>
                                <h1 className='text-5xl font-bold text-white mt-20 font placeText'>Welcome to API</h1>
                                <h2 className='text-4xl font-bold text-white mt-5 font'>Electronics Devise</h2>
                                <p className='text-white mt-4'>Developed a scalable Electronics Store API that provides real-time access to diverse electronic products with advanced querying, pagination, and optimized performance, enabling seamless integration with modern frontend applications.</p>
                                <h2 className='text-4xl font-bold text-white mt-5 font'>Peripherals | Basic Electronics</h2>
                                <div className='mt-10'>
                                    <a href='https://github.com/Abdelkader-programmer/Electronics_Store_API' target="_blank" rel="noopener noreferrer" className=' bg-white duration-200 text-black hover:bg-gray-200 font-bold py-4 px-6 rounded'>
                                        Try Now <GitHubIcon sx={{ width: "40px", height: "40px" }} className=" -mt-1" />
                                    </a>
                                </div>
                            </div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}