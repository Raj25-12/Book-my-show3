import React, { useContext, useEffect } from 'react';
import { seats } from '../data';
import '../CSS/LastBookingDetail.css';
import BsContext from '../Context/BsContext';

const LastBookingDetail = () => {
  const { lastBookingDetails, handleGetBooking } = useContext(BsContext);

  useEffect(() => {
    // Fetch last booking on mount
    handleGetBooking();
    // Intentionally empty deps to avoid repeated fetches on each render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const seatCount = lastBookingDetails?.seats || {};

  return (
    <div className='last_booking_details_container_main'>
      <h2 className='last_booking_detail_header'>Last Booking:</h2>
      {lastBookingDetails ? (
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
        </>
      ) : (
        <p className='no_preivious'>No previous booking</p>
      )}
    </div>
  );
};

export default LastBookingDetail;