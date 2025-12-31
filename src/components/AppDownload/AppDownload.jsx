import React from 'react'
import './AppDownload.css'
import {assets} from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='app-downlode' id='app-downlode'>
        <h2>For Better Experience Download Tomato App</h2>
        <div className="app-downlode-link">
            <img src={assets.app_store} alt="" />
            <img src={assets.play_store} alt="" />
        </div>
    </div>
  )
}

export default AppDownload