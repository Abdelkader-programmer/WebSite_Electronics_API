import '../App.css';
import laptop from '../assets/laptop.webp';
import screen from '../assets/screen.webp';
import cases from '../assets/Cases.webp'; 
import keyboard from '../assets/keyboard.webp';
import mouse from '../assets/mouse.webp';
import speaker from '../assets/speakers.webp';
import printer from '../assets/printer.webp';

export default function BasicElectronics(){
    return(
        <>
            <section className='w-full mt-38'>
                <div className='w-[80%] m-auto border-4 border-white rounded-xl p-4'>
                    <h1 className='text-4xl font-bold text-white text-center font'>Basic Electronics</h1>
                    {/* Laptop */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Laptop</h3>
                        <img src={laptop} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/laptops" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/laptops</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Screen */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Screen</h3>
                        <img src={screen} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/screen" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/screen</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Cases */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Cases</h3>
                        <img src={cases} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/case" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/case</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Keyboard */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Keyboard</h3>
                        <img src={keyboard} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/keyboard" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/keyboard</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Mouse */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Mouse</h3>
                        <img src={mouse} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/mouse" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/mouse</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Speaker */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Speaker</h3>
                        <img src={speaker} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/speakers" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/speakers</a>
                        </div>
                    </div>
                    <hr className="w-[95%] m-auto border-2 border-white mt-10"></hr>
                    {/* Printer */}
                    <div className='w-full mt-10'>
                        <h3 className='text-4xl font-bold text-white text-center font'>Printer</h3>
                        <img src={printer} alt="webp" className='w-22 h-22 m-auto mt-1' />
                        <div className='w-full text-center overflow-y-auto'>
                            <a href="https://electronics-store-api-two.vercel.app/api/products/category/printers" target="_blank" rel="noopener noreferrer" className='text-white underline'>https://electronics-store-api-two.vercel.app/api/products/category/printers</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}