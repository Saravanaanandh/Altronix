import React, { useEffect, useState } from 'react'  
import round from './../assets/shield.png'
import captain from './../assets/captain.png'
import thor from './../assets/thor.png'
import hywkeye from './../assets/hywkeye.png'
import ironman from './../assets/ironman3.png'   
import rightlady from './../assets/new_2_1.png'
import skydiver from './../assets/skydiver.png'
import mask from './../assets/mask.png'
import spiderman from './../assets/spiderman.png'
import hulk from './../assets/hulk.png'
import strange from './../assets/strange.png'
import flylady from './../assets/new_1.png' 
import {motion} from 'framer-motion'
import styled, { keyframes } from 'styled-components'
import './../App.css'
import { useNavigate } from 'react-router-dom'
import dotenv from 'dotenv'

dotenv.config();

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
  width:${props => props.click ? "150px" : "250px"};
  height:${props => props.click ? "150px" : "250px"};
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap: 1.2rem;
  position: absolute;
  top: ${props => props.click ? '15%' : '50%'};
  left:${props => props.click ? '8%' : '50%'};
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
&>:last-child{
  font-weight: bold;
  font-size:1.3rem;
  color:white; 
  display:${props => props.click ? "none":"block"}; 
}
`
const Login = styled.p`
  position:absolute;
  top:10%;
  right:15%; 
  font-weight:bold;
  font-size:1.2rem;
  color:white;
  cursor:pointer;
  z-index:40;
`
const About = styled.p`
  position:absolute;
  top:50%;
  right:5%; 
  font-weight:bold;
  font-size:1.2rem;
  color:white;
  transform:rotate(90deg);
  z-index:30;
  cursor:pointer;
`
const Events = styled.p`
  position:absolute;
  left:50%;
  bottom:10%; 
  transform:translateX(-50%);
  font-weight:bold;
  font-size:1.2rem;
  color:white; 
  z-index:30;
  cursor:pointer;
`
const Contact = styled.p`
  position:absolute;
  top:50%;
  left:5%; 
  font-weight:bold;
  font-size:1.2rem;
  color:white;
  transform:rotate(90deg);
  z-index:30;
  cursor:pointer;
`

const float = keyframes`
0%{transform:translateY(-10px);}
50%{transform:translateY(15px);}
100%{transform:translateY(-10px);}
`
const Captain = styled.div` 
  height:70%;
  position:absolute;
  bottom:0; 
  left:50%;
  transform:translateX(-50%);
  z-index:20;
`
const Thor = styled.div` 
  height:65%;
  position:absolute;
  bottom:0; 
  left:33%;
  transform:translateX(-50%);
  z-index:18;
`
const Ironman = styled.div` 
  height:60%;
  position:absolute;
  bottom:0; 
  left:17%;
  transform:translateX(-50%);
  z-index:16;
`
const Hywkeye = styled.div` 
  height:50%;
  position:absolute;
  bottom:15%; 
  left:15%;
  transform:translateX(-50%);
  z-index:14;
`
const Rightlady = styled.div` 
  height:62%;
  position:absolute;
  bottom:0; 
  left:68%;
  transform:translateX(-50%);
  z-index:18;
`
const Skydiver = styled.div` 
  height:58%;
  position:absolute;
  bottom:0; 
  left:81%;
  transform:translateX(-50%);
  z-index:14;
`
const Mask = styled.div`  
  height:48%;
  position:absolute;
  bottom:-1%; 
  left:88%;
  transform:translateX(-50%);
  z-index:12;
`
const Spiderman = styled.div` 
  height:55%;
  position:absolute;
  top:-10%; 
  left:21%;
  transform:translateX(-50%);
  z-index:20;
`
const Hulk = styled.div` 
  height:50%;
  position:absolute;
  top:0; 
  right:-1%;
  transform:translateX(-50%);
  z-index:16;
`
const Strange = styled.div` 
  height:68%;
  position:absolute;
  top:0; 
  left:50%;
  transform:translateX(-50%);
  z-index:12;

&>:first-child{
  animation:${float} 4s ease 9s infinite;
}
`
const Flylady = styled.div` 
  height:40%;
  position:absolute;
  top:0; 
  right:20%;
  transform:translateX(-50%);
  z-index:12;
`
const HomePage = () => {

  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isFullscreen) {
        exitFullscreen();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  const enterFullscreen = () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen(); // Firefox
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen(); // Chrome, Safari & Opera
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen(); // IE/Edge
    }
    setIsFullscreen(true);
  };

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    setIsFullscreen(false);
  };

  useEffect(() => {
    const handleClick = () => { 
        enterFullscreen();
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [isFullscreen]);

  const participant = {
    name:"saravana",
    email:"saravana@gmail.com",
    college:"GCES",
    contact:"8610100739"
  }
  const [click, setClick] = useState(false);
  const [amt, setAmt] = useState('200');
  const navigate = useNavigate();
  
  const handlePayment = (e) => {
    e.preventDefault(); 
    var options = {
      key: import.meta.env.KEY,
      key_secret: import.meta.env.KEY_SECRET,
      amount: 20000,  
      currency: "INR",
      name: "Sympo 2024",
      description: "Test Transaction",
      image: round,
      handler: function (response) {

          fetch(import.meta.env.APPURL, {
            method: "POST", 
            body: JSON.stringify({
              name: participant.name,
              email: participant.email,
              college: participant.college,
              payment_id: response.razorpay_payment_id,
              contact: participant.contact,
              amount: 200
            })
          })
          .then(res => res.json())
          .then(data => {
            alert("Registration Successful!");
          })
          .catch((err) => {
            console.log(err)
            alert("Saved payment, but sheet update failed");
          }); 
        },
      prefill: {
        name: participant.name,
        email: participant.email,
        contact: participant.contact
      },
      method:{
        netbanking: false,
        card: false,
        upi: true,
        wallet: false
      },
      notes: {
        address: "Razorpay Corporate Office"
      },
      theme: {
        color: "#3399cc"
      }
    };
    var pay = new window.Razorpay(options);
    pay.open(); 
  }
  return (
    <div className="main">
      <div className={` relative w-full h-[100vh] ${!click ? "bg-[#000000a6]": ""} transition-[background-color] duration-700`}> 
        <Center onClick={()=>setClick(!click)} click={click}>
          <img src={round} alt="spining image" />  
          <p>Click Here...</p>
        </Center> 

        {
          click && (
            <div  className='w-full h-full relative top-0 left-0'>
              <Captain>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={captain} 
                  alt="" 
                  initial={{
                      y:700,
                      scale:0
                  }}
                  animate={{
                      y:0,
                      scale:1,
                      transition:{ type: 'tween', duration:0.6, delay: 0.2}
                  }}
                />
              </Captain> 
              <Thor>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={thor} 
                  alt="" 
                  initial={{
                      x:300,
                      scale:0
                  }}
                  animate={{
                      x:0, 
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 1}
                  }}
                />
              </Thor> 
              <Ironman>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={ironman} 
                  alt="" 
                  initial={{
                      x:400,
                      scale:0, 
                  }}
                  animate={{
                      x:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 1.7}
                  }}
                />
              </Ironman> 
              <Hywkeye>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={hywkeye} 
                  alt="" 
                  initial={{
                      x:500,
                      scale:0, 
                  }}
                  animate={{
                      x:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 3.3}
                  }}
                />
              </Hywkeye> 
              <Rightlady>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={rightlady} 
                  alt="" 
                  initial={{
                      x:-300,
                      scale:0
                  }}
                  animate={{
                      x:0, 
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 1}
                  }}
                />
              </Rightlady> 
              <Skydiver>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={skydiver} 
                  alt="" 
                  initial={{
                      x:-400,
                      scale:0, 
                  }}
                  animate={{
                      x:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 1.7}
                  }}
                />
              </Skydiver> 
              <Mask>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={mask} 
                  alt="" 
                  initial={{
                      x:-500,
                      scale:0, 
                  }}
                  animate={{
                      x:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 3.3}
                  }}
                />
              </Mask> 
              <Spiderman>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={spiderman} 
                  alt="" 
                  initial={{
                      y:-500,
                      scale:0.5
                  }}
                  animate={{
                      y:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 4}
                  }}
                />
              </Spiderman> 
              <Hulk>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={hulk} 
                  alt="" 
                  initial={{
                      x:700,
                      y:-500,
                      scale:0.5
                  }}
                  animate={{
                      x:0,
                      y:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 4.5}
                  }}
                />
              </Hulk> 
              <Flylady>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={flylady} 
                  alt="" 
                  initial={{
                      x:100,
                      y:200,
                      scale:0
                  }}
                  animate={{
                      x:0,
                      y:0,
                      scale:1,
                      transition:{ type: 'tween', duration:1, delay: 4.7}
                  }}
                />
              </Flylady>  
              <Strange>
                <motion.img 
                  className='w-full h-full object-cover' 
                  src={strange} 
                  alt="" 
                  initial={{
                      y:700,
                      scale:0
                  }}
                  animate={{
                      y:0,
                      scale:1,
                      transition:{ type: 'tween', duration:3.5, delay: 5}
                  }}
                />
              </Strange> 

              <Login
                onClick={handlePayment}
              >
                <motion.h2
                  initial={{
                    y:-200,
                  }} 
                  animate={{
                    y:0,
                    transition:{type:"spring", duration:1, delay:10}
                  }}
                >
                  REGISTER
                </motion.h2>
              </Login>
              <About onClick={()=> navigate('/about')}>
                <motion.h2
                  initial={{
                    y:-300,
                  }} 
                  animate={{
                    y:0,
                    transition:{type:"spring", duration:1, delay:10}
                  }}
                >
                  ABOUT 
                </motion.h2>
              </About>
              <Events onClick={()=>navigate('/events')}>
                <motion.h2
                  initial={{
                    y:300,
                  }} 
                  animate={{
                    y:0,
                    transition:{type:"spring", duration:1, delay:10}
                  }}
                >
                  EVENTS
                </motion.h2>
              </Events>
              <Contact>
                <motion.h2
                  initial={{
                    y:300,
                  }} 
                  animate={{
                    y:0,
                    transition:{type:"spring", duration:1, delay:10}
                  }}
                >
                  CONTACT 
                </motion.h2>
              </Contact>
            </div>
          )
        }
      </div>

    </div>
  )
}

export default HomePage