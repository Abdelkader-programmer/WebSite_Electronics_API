import '../App.css';
import motherboards from '../assets/Motherboards.webp';
import ram from '../assets/Ram.webp';
import gpus from '../assets/GPUs.webp';
import cpus from '../assets/CPUs.webp';
import accessories from '../assets/Accessories.webp';

export default function Peripherals(){
    return(
        <>
            <section className='w-full mt-38'>
                <div className='w-[80%] m-auto border-4 border-white rounded-xl p-4'>
                    <h1 className='text-4xl font-bold text-white text-center font'>Peripherals</h1>
                    {/* Motherboards */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Motherboards</h3>
                        <img src={motherboards} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/motherboard" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/motherboard</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Ram */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Ram</h3>
                        <img src={ram} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/ram" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/ram</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Gpus */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Gpus</h3>
                        <img src={gpus} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/gpu" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/gpu</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Cpus */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Cpus</h3>
                        <img src={cpus} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/cpu" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/cpu</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Accessories */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Accessories</h3>
                        <img src={accessories} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/accessories" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/accessories</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}