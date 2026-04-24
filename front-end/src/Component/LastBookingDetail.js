import React, { useContext } from 'react';
import { seats } from '../data';
import '../CSS/LastBookingDetail.css';
import BsContext from '../Context/BsContext';

const LastBookingDetail = () => {
  const { lastBookingDetails, lastBookingError, handleGetBooking } = useContext(BsContext);

  const seatCount = lastBookingDetails?.seats || {};

  return (
    <div className='last_booking_details_container_main'>
      <h2 className='last_booking_detail_header'>Last Booking:</h2>
      {lastBookingError ? (
        <div>
          <p className='error_message' style={{ color: 'red' }}>{lastBookingError}</p>
          <button className='refresh-btn' onClick={handleGetBooking}>Refresh</button>
        </div>
      ) : lastBookingDetails ? (
        <>
          <div className='seats_container'>
            <p className='seats_header'>Seats:</p>
            <ul className='seats'>
              {seats.map((seat, index) => (
                <li className='seats_value' key={index}>
                  {seat}: {Number(seatCount[seat] ?? 0)}
                </li>
              ))}
            </ul>
          </div>
          <p className='slot' style={{ textAlign: 'left' }}>
            Slot: <span>{lastBookingDetails.slot || '-'}</span>
          </p>
          <p className='movie'>
            Movie: <span>{lastBookingDetails.movie || '-'}</span>
          </p>
          <button className='refresh-btn' onClick={handleGetBooking}>Refresh</button>
        </>
      ) : (
        <div>
          <p className='no_previous'>No previous booking</p>
          <button className='refresh-btn' onClick={handleGetBooking}>Refresh</button>
        </div>
      )}
    </div>
  );
};

export default LastBookingDetail;

