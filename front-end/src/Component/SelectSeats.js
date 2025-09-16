import React, { useContext } from 'react'
import { seats } from '../data'
import SeatInputs from './SeatInputs'
import '../CSS/SelectSeats.css'
import BsContext from '../Context/BsContext'

const SelectSeats = () => {

  const context = useContext(BsContext)
  const {noOfSeats,changeNoOfSeats} = context



  return (
    <div className='SS_wrapper'>
        <h1 className='SS_heading'> Select Seats :</h1>
        <div className='SS_main_container'>
            {seats.map((el,index) => {
                return(
                    <SeatInputs key={index} text={el} noOfSeats={noOfSeats} changeNoOfSeats={changeNoOfSeats}/>
                )
            })}
        </div>
    </div>
  )
}

export default SelectSeats
