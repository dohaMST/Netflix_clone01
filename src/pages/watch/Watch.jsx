import React from 'react'
import "./watch.scss"
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

function Watch() {
  return (
    <div className="watch">
        <div className="back">
            <ArrowBackIcon/>
            home
        </div>
        <video  src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      
                className="video"
                autoPlay
                progress
                controls></video>
    </div>
  )
}

export default Watch