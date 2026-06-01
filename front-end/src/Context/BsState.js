import { useEffect, useState } from "react";
import BsContext from "./BsContext";

const API_URL = process.env.REACT_APP_API_URL || '';

const BsState = (props) => {

    const[errorPopup,setErrorPopup] = useState(false) 

    const[errorMessage,setErrorMessage] = useState("")

    const [movie,changeMovie] = useState('')

    const [time,changeTime] = useState('')

    const [noOfSeats,changeNoOfSeats] = useState({
        A1: 0,
        A2: 0,
        A3: 0,
        A4: 0,
        D1: 0,
        D2: 0,
    })

    const [lastBookingDetails,setLastBookingDetails] = useState(null)
    const [lastBookingError,setLastBookingError] = useState('')

    const handlePostBooking = async () => {
        setErrorPopup(false);
        setErrorMessage("");
        try {
            const response = await fetch(`${API_URL}/api/booking`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ movie, slot: time, seats: noOfSeats }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrorPopup(true);
                setErrorMessage(data.message || "Booking failed");
                return;
            }

            changeTime('');
            changeMovie('');
            changeNoOfSeats({
                A1: 0,
                A2: 0,
                A3: 0,
                A4: 0,
                D1: 0,
                D2: 0,
            });
            setLastBookingDetails(data.data);
            setLastBookingError('');
            window.localStorage.clear();
        } catch (err) {
            setErrorPopup(true);
            setErrorMessage('Unable to reach server. Please ensure backend is running.');
        }
    };

const handleGetBooking = async () => {
        setLastBookingError('');
        try {
            const response = await fetch(`${API_URL}/api/booking`, { method: 'GET' });
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || `HTTP ${response.status}`);
            }
            const data = await response.json();
            setLastBookingDetails(data.data);
        } catch (err) {
            setLastBookingDetails(null);
            setLastBookingError(err.message || 'Failed to fetch last booking. Ensure backend is running.');
        }
    }

    useEffect(() => {
        // Load localStorage
        const movie = window.localStorage.getItem("movie");
        const slot = window.localStorage.getItem("slot");
        const seats = JSON.parse(window.localStorage.getItem("seats") || '{}');
          
        if (movie) changeMovie(movie);
        if (slot) changeTime(slot);
        if (seats) changeNoOfSeats(seats);
        
        // Fetch last booking
        handleGetBooking();
    }, []);

    return(
        <BsContext.Provider value={{movie,changeMovie,time,changeTime,noOfSeats,changeNoOfSeats,lastBookingDetails,lastBookingError,handleGetBooking,handlePostBooking,errorMessage,errorPopup,setErrorMessage,setErrorPopup}}>{props.children}</BsContext.Provider>
    )
}

export default BsState;

