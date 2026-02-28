import '../App.css';
import moment from 'moment';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

export default function DateAndTime(){
    return(
        <>
            <section className='w-full bg-black p-2 fixed top-20 z-10 place'>
                <div className='w-full text-center'>
                    <h1 className='text-white'><CalendarMonthIcon className='-mt-1.5' /> {moment().format('MMMM Do YYYY, h:mm:ss A')} <AccessAlarmIcon className='-mt-1.5' /></h1>
                </div>
            </section>
        </>
    )
}