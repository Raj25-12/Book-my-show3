import { useEffect, useState } from "react";
import BsContext from "./BsContext";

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

    const handlePostBooking = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/booking', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ movie, slot: time, seats: noOfSeats }),
            });

            const data = await response.json();

            setErrorPopup(true);
            setErrorMessage(data.message);

            if (response.ok) {
                changeTime('');
                changeMovie('');
                setLastBookingDetails(data.data);
                window.localStorage.clear();
            }
        } catch (err) {
            setErrorPopup(true);
            setErrorMessage('Unable to reach server. Please ensure backend is running on port 8080.');
        }
    };

const handleGetBooking = async () => {
        try {
            console.log('Fetching last booking...');
            const response = await fetch('http://localhost:8080/api/booking', { method: 'GET' });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            console.log('Last booking data:', data.data);
            setLastBookingDetails(data.data);
        } catch (err) {
            console.error('Get booking error:', err.message);
            setLastBookingDetails(null);
            setErrorMessage(`Failed to fetch last booking: ${err.message}. Ensure backend is running on port 8080.`);
            setErrorPopup(true);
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
        <BsContext.Provider value={{movie,changeMovie,time,changeTime,noOfSeats,changeNoOfSeats,lastBookingDetails,handleGetBooking,handlePostBooking,errorMessage,errorPopup,setErrorMessage,setErrorPopup}}>{props.children}</BsContext.Provider>
    )
}

export default BsState;