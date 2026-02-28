import '../App.css';
import Marquee from 'react-fast-marquee';
// imgs
import laptop from '../assets/laptop.webp';
import screen from '../assets/screen.webp';
import cases from '../assets/Cases.webp'; 
import keyboard from '../assets/keyboard.webp';
import mouse from '../assets/mouse.webp';
import speaker from '../assets/speakers.webp';
import printer from '../assets/printer.webp';
import storage from '../assets/Storage.webp';
import motherboards from '../assets/Motherboards.webp';
import ram from '../assets/Ram.webp';
import gpus from '../assets/GPUs.webp';
import cpus from '../assets/CPUs.webp';
import accessories from '../assets/Accessories.webp';

export default function MarqueeSlide(){
    return(
        <>
            <Marquee direction='right' className="w-full mt-32" speed={80}>
                <div className='w-full flex gap-20 px-12'>
                    <div>
                        <img src={laptop} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={screen} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={cases} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={keyboard} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={mouse} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={speaker} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={printer} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={storage} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={motherboards} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={ram} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={gpus} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={cpus} alt="webp" className='w-20 h-20' />
                    </div>
                    <div>
                        <img src={accessories} alt="webp" className='w-20 h-20' />
                    </div>
                </div>
            </Marquee>
        </>
    )
}