import React, { useState } from 'react'
import './style.css';

function Frame() {
  return (
    <div style={{ alignContent:'center', alignItems:'center', overflowX:'hidden'}}>
      <header style={{display:'flex', justifyContent:'space-between', top:'0', alignContent:'center', alignItems:'center', marginLeft:'40px', padding:'5px'}}>
        <div>
            <img src='/nikelogo.webp' style={{width:'150px', height:'auto', fill:'black'}} />
        </div>
        <div style={{display:'flex', gap:'2rem'}}>
          <div style={{display:'flex', justifyContent:'start', flexDirection:'column', alignContent:'start', alignItems:'start'}}>
            <a className='hedbut'>Men</a>
            </div>
            <a className='hedbut'>Women</a>
            <a className='hedbut'>Kids</a>
            <a className='hedbut'>About us</a>
        </div>
      </header>
      <main style={{display:'flex', alignItems:'center', alignContent:'center', width:'100%', flexDirection:'column', gap:'2rem'}}>
        {/*Red shoe section*/}
        <div style={{backgroundImage:'url(/background.jpg)', height:'100vh', backgroundRepeat:'no-repeat', backgroundPosition:'center', backgroundSize:'cover', width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', justifyContent:'center', alignContent:'start', alignItems:'start', flexDirection:'column', width:'400px', marginLeft:'120px'}}>
    <h1 style={{color:'white', fontSize:'40px', margin:'0'}}>NEW DESIGN OUT</h1>
    <p style={{color:'white', fontSize:'20px', margin:'0', fontWeight:'600'}}>Experience the next level of speed, comfort, and power. make your world brighter with our new nikes. For the lowest price</p>
    <h1 style={{color:'white', fontSize:'35px', margin:''}}>$500</h1>
    <a className='tshop'>To shop</a>
    </div> 
        <div style={{display:'flex', justifyContent:'center', alignContent:'center', alignItems:'center'}}>
    <img src='/redshoe.jpg' style={{width:'600px', height:'auto'}}/>
    </div>
    </div>
    {/*Man/Women section*/}
    <div style={{height:'500px', width:'100%', display:'flex', justifyContent:'center', alignItems:'start', alignContent:'start', gap:'2rem'}}>
      <div style={{display:'flex', justifyContent:'end', alignContent:'center', alignItems:'center', backgroundImage:'url(/Men.jpg)', backgroundSize:'cover', backgroundPosition:'center', width:"700px", height:'700px', flexDirection:'column'}}>
        <p style={{color:'white', fontWeight:'600', fontSize:'25px', margin:'0'}}>Shop for Men</p>
        <p style={{color:'white', fontWeight:'400', fontSize:'20px', margin:'0'}}>Find your style</p>
        <a className='tshop' style={{margin:'10px'}}>To shop</a>
      </div>
      <div style={{display:'flex', justifyContent:'end', alignContent:'center', alignItems:'center', backgroundImage:'url(/Women.jpg)', backgroundSize:'cover', backgroundPosition:'center', width:"700px", height:'700px', flexDirection:'column'}}>
        <p style={{color:'black', fontWeight:'600', fontSize:'25px', margin:'0'}}>Shop for Women</p>
        <p style={{color:'black', fontWeight:'400', fontSize:'20px', margin:'0'}}>Buy your dream clothes</p>
        <a className='tshop' style={{margin:'10px', color:'black'}}>To shop</a>
      </div>
    </div>
    <div style={{height:'900px', width:'100%', display:'flex', justifyContent:'center', alignItems:'end', alignContent:'end', gap:'2rem'}}>
      <div style={{display:'flex', justifyContent:'end', alignContent:'center', alignItems:'center', backgroundImage:'url(/Newy.jpg)', backgroundSize:'cover', backgroundPosition:'center', width:"100%", height:'700px', flexDirection:'column'}}>
        <p style={{color:'white', fontWeight:'600', fontSize:'35px', margin:'0'}}>Start your new year fresh</p>
        <p style={{color:'white', fontWeight:'400', fontSize:'30px', margin:'0'}}>Style has no limit</p>
        <a className='tshop' style={{margin:'10px'}}>To shop</a>
      </div>
      </div>
      </main>
      <footer>

      </footer>
    </div>
  )
}

export default Frame


