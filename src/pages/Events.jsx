import Galaxy from '@/components/Galaxy'
import React from 'react'
import './../App.css'
import { Grid } from '@mui/material' 
import ntCardFront from './../assets/nt_frontcard.png'
import ElectricBorder from '@/components/ElectricBorder' 
import styled, { keyframes } from 'styled-components'
import {motion} from 'framer-motion'
import round from './../assets/shield.png' 
import AliceCarousel from 'react-alice-carousel'
import 'react-alice-carousel/lib/alice-carousel.css';
import CardFrontSide from '@/components/CardFrontSide'
import tCardBack from './../assets/t_back.png'
import tCardFront from './../assets/t_frontcard.png' 
import './../App.css'
import { useNavigate } from 'react-router-dom'
import BigText from '@/components/BigText';

const rotate = keyframes`
  from{
    transform: rotate(0deg);
  }
  to{
  transform:rotate(360deg)
  }
`

const Center = styled.div
` 
  width: 120px;
  height:120px;  
  position: absolute;
  bottom: 2%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor:pointer;
  transition: all .7s ease-in-out;
  z-index:30;
&>:first-child{ 
  width:full;
  height:full;
  cursor:pointer;
  animation:${rotate} 4s linear infinite;
} 
`


const Events = () => {
  
    const titems = [1,1,1,1].map((item,index)=> <CardFrontSide event={"technical"}/> )
    const ntitems = [1,1,1,1].map((item,index)=> <CardFrontSide event={"nontechnical"}/>)
    const navigate = useNavigate();
    
  return (
    <div className='about'> 
        <div style={{ width: '100%', height: '100%', position: 'relative' }}> 
            <Galaxy
                starSpeed={0.4}
                density={0.6}
                hueShift={110}
                speed={1.25}
                glowIntensity={0.25}
                saturation={0}
                mouseRepulsion
                repulsionStrength={1}
                twinkleIntensity={0.5}
                rotationSpeed={0.2}
                transparent
            />    
            <Center onClick={()=> navigate('/')}>
                <motion.img 
                    src={round} alt="logo" 
                    initial={{ 
                    scale:0
                    }}
                    animate={{ 
                    scale:1,
                    transition:{type: 'tween', duration:1.6, delay: 1.4}
                    }}
                />  
            </Center>
            <Grid container spacing={30} sx={{width:"100%",height:"100%",justifyContent:"center", alignItems:"center",zIndex:10,position:"absolute",top:0, left:0, paddingX:"80px", paddingY:"40px"}}>
                
                     
                    <Grid  
                        item
                        size={{xs:9, lg:5}}
                        sx={{backgroundColor:"#000000a5", borderRadius:"15px",position:"relative"}}
                    > 
                        <ElectricBorder
                            cardProps={{"speed":1,"chaos":0.1,"borderRadius":15}}
                        > 
                            <div className='pt-10 px-10'> 
                                <AliceCarousel  
                                    items={titems}  
                                    mouseTracking
                                    autoPlay
                                    autoPlayInterval={1500} 
                                    animationType='smooth' 
                                    animationDuration={1000}
                                    infinite
                                    controlsStrategy="alternate" 
                                /> 
                            </div>
                        </ElectricBorder>   
                    </Grid> 
                    <Grid  
                        item
                        size={{xs:9, lg:5}}
                        sx={{backgroundColor:"#000000a5", borderRadius:"15px",position:"relative"}}
                    > 
                        <ElectricBorder
                            cardProps={{"speed":1,"chaos":0.1,"borderRadius":15}}
                        > 
                            <div className='pt-10 px-10'> 
                                <AliceCarousel  
                                    items={ntitems}  
                                    mouseTracking
                                    autoPlay
                                    autoPlayInterval={1500} 
                                    animationType='smooth' 
                                    animationDuration={1000}
                                    infinite
                                    controlsStrategy="alternate" 
                                /> 
                            </div>
                        </ElectricBorder>   
                    </Grid> 
                    
            </Grid> 
            <BigText top={"0%"} right={"0%"} left={"5%"} text={"EVENTS"}/>
        </div>
    </div>
  )
}

export default Events