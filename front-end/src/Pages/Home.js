import React, { useContext } from 'react'
import SelectMovie from '../Component/SelectMovie'
import LastBookingDetail from '../Component/LastBookingDetail'
import TimeSchedule from '../Component/TimeSchedule'
import SelectSeats from '../Component/SelectSeats'
import '../CSS/Home.css'
import BsContext from '../Context/BsContext'


const Home = () => {
  const context = useContext(BsContext)

  const {
    movie,
    time,
    noOfseats,
    handlePostBooking,
    setErrorPopup,
    setErrorMessage
  }= context

  const handleBookNow = () => {
    if(!movie){
      setErrorPopup(true)
      setErrorMessage("please select a  movie")
    }    
    else{
      handlePostBooking()
    }
  }


  return (
    <div className='container'>
        <div className='wrapper'>
        <div className='select_movie_component'>
        <SelectMovie/>
        </div>
        <div className='last_booking_detail_container'>
         <LastBookingDetail/>  
        </div>
        </div>
     
        <div className='time_seats_container'>
             <TimeSchedule/>
             <SelectSeats/>
              <button className='BN-btn' onClick={()=> {
                handleBookNow()
              }}>Book Now</button> 
        </div>

    </div>
  )
}

export default Home
