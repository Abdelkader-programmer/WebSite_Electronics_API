import '../App.css';
import myLogo from '../assets/myLogo.webp';
import PersonIcon from '@mui/icons-material/Person';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import DevicesIcon from '@mui/icons-material/Devices';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer(){

    return(
        <>
            <hr className="w-[90%] mt-32 m-auto border-2 border-white"></hr>
            <footer className="mt-32">
                <div className="w-full p-5 bg-white grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1">
                    <div className="w-[90%] m-auto text-center mt-5">
                        <h1 className="text-4xl text-black font font-bold"><PersonIcon sx={{ width: "55px", height: "55px" }} className='-mt-3'/> Owner</h1>
                        <h1 className="text-4xl text-black font font-bold mt-5 textOwner">Abdelkader Mahmoud</h1>
                        {/* <i className="fa-solid fa-laptop mt-5 text-white w-16 h-16"></i> */}
                        <LaptopMacIcon className='mt-3 text-black' sx={{ width: "85px", height: "85px" }} />
                        <hr className="w-full mt-2 text-black"></hr>
                        <div className="mt-5 flex gap-5 justify-center">
                            <a href="https://www.facebook.com/share/16fv1Xr1uu/" rel="noopener"  target="_blank" title="Facebook"><FacebookRoundedIcon className='text-black' sx={{ width: "55px", height: "55px" }} /></a>
                            <a href="https://github.com/Abdelkader-programmer" rel="noopener" target="_blank" title="Github"><GitHubIcon className='text-black' sx={{ width: "55px", height: "55px" }} /></a>
                            <a href="https://www.linkedin.com/in/abdelkader-mahmoud/" rel="noopener" target="_blank" title="Linkedin"><LinkedInIcon className='text-black' sx={{ width: "55px", height: "55px" }} /></a>
                            <a href="https://www.tiktok.com/@abdelkader6551?is_from_webapp=1&sender_device=pc" rel="noopener" target="_blank" title="Tiktok"></a>
                        </div>
                    </div>
                    <div className='w-[90%] m-auto mt-5'>
                        <img src={myLogo} alt="webp" className="w-[40%] m-auto phoneWidth rounded-full border-4 border-black" />
                    </div>
                </div>
                <div className="bg-white border-t-4 border-black p-1 text-center">
                    <h1 className="text-4xl text-black font text-center font-bold mt-2">API Electronics <DevicesIcon sx={{ width: "55px", height: "55px" }} /></h1>
                </div>
                <div className="w-full text-center">
                    <p className="text-white">Abdelkader Elshehawy@2026</p>
                </div>
            </footer>
        </>
    )
}