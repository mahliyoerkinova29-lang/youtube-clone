import React from 'react'
import PLayVideo from '../Components/PlayVideo/PLayVideo'
import Recomended from '../Components/Recomended/Recomended'

function Video() {
  return (
    <>
        <div className='flex gap-x-[20px]'>
            <PLayVideo/>
            <Recomended/>
        </div>
    </>
  )
}

export default Video