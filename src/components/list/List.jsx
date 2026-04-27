import React, { useRef, useState } from 'react'
import "./list.scss"
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import ListItem from "../listItem/ListItem"

function List() {
  const listRef = useRef()
  const [slideNumber, setSlideNumber] = useState(0)
  const [isMoved, setIsMoved] = useState(false)
  
  const handleClick = (dir)=>{
    setIsMoved(true)
    let distance = listRef.current.getBoundingClientRect().x -50
    if (dir === 'left' && slideNumber > 0){
      setSlideNumber(slideNumber - 1)
      console.log(listRef.current.getBoundingClientRect())
      listRef.current.style.transform = `translateX(${225 + distance}px)`
    }
    if (dir === 'right' && slideNumber < 5){
      setSlideNumber(slideNumber + 1) 
      listRef.current.style.transform = `translateX(${-225 + distance}px)`
    }
    // slideNumber === -1 ? setIsMoved(false) : setIsMoved(true)
  }


  return (
    <div className="list">
        <span className="listTitle">Continue to watch</span>
        <div className="wrapper">
            <ArrowBackIosNewOutlinedIcon
              style={{display: !isMoved && "none"}}
              className='sliderArrow left' onClick = {()=>handleClick('left')}/>
            <div className="container" ref={listRef}>
                <ListItem index ={0}/>
                <ListItem index ={1}/>
                <ListItem index ={2}/>
                <ListItem index ={3}/>
                <ListItem index ={4}/>
                <ListItem index ={5}/>
                <ListItem index ={6}/>
                <ListItem index ={7}/>
                <ListItem index ={8}/>
                <ListItem index ={9}/>
            </div>
            <ArrowForwardIosOutlinedIcon className='sliderArrow right' onClick = {()=>handleClick('right')}/>
        </div>
    </div>
  )
}

export default List