import React, { useContext, useState } from 'react'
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
    noOfSeats,
    handlePostBooking,
    setErrorPopup,
    setErrorMessage
  }= context

  const [bookingLoading, setBookingLoading] = useState(false);

  const handleBookNow = async () => {
    if (!movie) {
      setErrorPopup(true);
      setErrorMessage("Please select a movie");
      return;
    }
    if (!time) {
      setErrorPopup(true);
      setErrorMessage("Please select a time slot");
      return;
    }
    if (Object.values(noOfSeats || {}).every(count => count === 0)) {
      setErrorPopup(true);
      setErrorMessage("Please select at least one seat");
      return;
    }

    setBookingLoading(true);
    console.log('Booking with:', { movie, slot: time, seats: noOfSeats });
    try {
      await handlePostBooking();
    } finally {
      setBookingLoading(false);
    }
  };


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
              <button 
                className='BN-btn' 
                onClick={handleBookNow}
                disabled={bookingLoading || !movie || !time || Object.values(noOfSeats || {}).every(count => count === 0)}
                style={{opacity: bookingLoading ? 0.6 : 1, cursor: bookingLoading ? 'not-allowed' : 'pointer'}}
              >
                {bookingLoading ? 'Booking...' : 'Book Now'}
              </button>
        </div>

    </div>
  )
}

export default Home
