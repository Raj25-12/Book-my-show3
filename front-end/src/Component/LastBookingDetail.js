import React, { useContext, useEffect, useState } from 'react';
import { seats } from '../data';
import '../CSS/LastBookingDetail.css';
import BsContext from '../Context/BsContext';

const LastBookingDetail = () => {
  const { lastBookingDetails, handleGetBooking, errorMessage, errorPopup, setErrorPopup, setErrorMessage } = useContext(BsContext);
  const [loading, setLoading] = useState(true);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    console.log('LastBookingDetail mounted, data:', lastBookingDetails);
    setLoading(false);
  }, [lastBookingDetails]);

  const refreshBooking = () => {
    console.log('Manual refresh clicked');
    setLocalError('');
    handleGetBooking();
  };

  const seatCount = lastBookingDetails?.seats || {};

  return (
    <div className='last_booking_details_container_main'>
      <h2 className='last_booking_detail_header'>Last Booking:</h2>
      {loading ? (
        <p>Loading...</p>
      ) : localError || errorPopup ? (
        <div>
          <p className='no_preivious' style={{color: 'red'}}>Error: {localError || errorMessage}</p>
          <button onClick={refreshBooking} style={{marginTop: '10px', padding: '5px 10px'}}>Refresh</button>
          {errorPopup && (
            <button onClick={() => setErrorPopup(false)} style={{marginLeft: '10px', padding: '5px 10px'}}>
              Close Error
            </button>
          )}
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
          <button onClick={refreshBooking} style={{marginTop: '10px', padding: '5px 10px'}}>Refresh</button>
        </>
      ) : (
        <div>
          <p className='no_preivious'>No previous booking</p>
          <button onClick={refreshBooking} style={{marginTop: '10px', padding: '5px 10px'}}>Refresh</button>
        </div>
      )}
    </div>
  );
};

export default LastBookingDetail;