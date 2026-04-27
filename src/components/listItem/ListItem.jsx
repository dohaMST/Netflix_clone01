import React, { useState } from 'react'
import "./listItem.scss"
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';

function ListItem({index}) {
  const [isHovered, setIsHovered] = useState(false)
  const trailer = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
  return (
    <div className='listItem'
        onMouseEnter={()=>{setIsHovered(true)}}
        onMouseLeave={()=>{setIsHovered(false)}}
        style={{left : isHovered && index * 225 - 50 + index * 2.5}}
    >
      <img src="https://occ-0-1723-92.1.nflxso.net/dnm/api/v6/X194eJsgWBDE2aQbaNdmCXGUP-Y/AAAABU7D36jL6KiLG1xI8Xg_cZK-hYQj1L8yRxbQuB0rcLCnAk8AhEK5EM83QI71bRHUm0qOYxonD88gaThgDaPu7NuUfRg.jpg?r=4ee" alt="" />

      {isHovered && 
      <>
        <video src={trailer} autoPlay="true" loop></video>
        
        <div className="itemInfo">
          <div className="icons">
            <PlayArrowOutlinedIcon className='icon'/>
            <AddOutlinedIcon className='icon'/>
            <ThumbUpAltOutlinedIcon className='icon'/>
            <ThumbDownAltOutlinedIcon className='icon'/>
          </div>
          <div className="itemInfoTop">
            <span>1 hour 14 mins</span>
            <span className="limit">+16</span>
            <span>1999</span>
          </div>
          <div className="desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, obcaecati accusamus? Odit   consequuntur atque voluptatum .</div>
          <div className="genre">action</div>
        </div>
      </>}
    </div>
  )
}

export default ListItem