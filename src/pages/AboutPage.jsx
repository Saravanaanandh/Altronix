import React from 'react' 
import captain from './../assets/a_captain.png'
import thor from './../assets/a_thor.png'
import hywkeye from './../assets/a_hywkeye.png'
import ironman from './../assets/a_ironman.png'   
import widow from './../assets/a_widow.png'
import vision from './../assets/a_vision.png'
import thanos from './../assets/a_thanos.png'
import spiderman from './../assets/a_spider.png'
import hulk from './../assets/a_hulk.png'
import strange from './../assets/a_strange.png'
import witch from './../assets/a_witch.png'   
import groot from './../assets/a_groot.png'   
import rocket from './../assets/a_rocket.png'   
import logo from './../assets/a_bglogo.png'   
import Galaxy from '@/components/Galaxy'
import styled, { keyframes } from 'styled-components'
import {motion} from 'framer-motion'
import './../App.css'
import round from './../assets/shield.png' 
import SplitText from '@/components/SplitText'
import TextType from '@/components/TextType'
import { useNavigate } from 'react-router-dom'
import BigText from '@/components/BigText'


const rotate = keyframes`
  from{
    transform: rotate(0deg);
  }
  to{
  transform:rotate(360deg)
  }
`

const float = keyframes`
0%{transform:translateY(-10px);}
50%{transform:translateY(15px);}
100%{transform:translateY(-10px);}
`

const Captain = styled.div` 
  height:50%;
  position:absolute;
  bottom:-10%; 
  right:-8%; 
  z-index:10;
`
const Thor = styled.div` 
  height:50%;
  position:absolute;
  right:-3%; 
  bottom:25%; 
  z-index:8;
`
const Ironman = styled.div` 
  height:40%;
  position:absolute;
  top:0; 
  right:-2%; 
  z-index:6;
`
const Hywkeye = styled.div` 
  height:30%;
  position:absolute;
  bottom:40%; 
  left:0%; 
  z-index:8;
`
const Widow = styled.div` 
  height:30%;
  position:absolute;
  bottom:-2%; 
  right:20%; 
  z-index:14;
`
const Groot = styled.div` 
  height:20%;
  position:absolute;
  bottom:-2%; 
  right:27%; 
  z-index:14;
`
const Vision = styled.div` 
  height:60%;
  position:absolute;
  bottom:-10%; 
  left:-8%; 
  z-index:10;
`
const Thanos = styled.div`  
  height:40%;
  position:absolute;
  bottom:-4%; 
  right:11%; 
  z-index:12;
`
const Spiderman = styled.div` 
  height:22%;
  position:absolute;
  top:3%; 
  left:8%; 
  z-index:5;
`
const Hulk = styled.div` 
  height:30%;
  position:absolute;
  bottom:-2%; 
  left:20%; 
  z-index:12;
`
const Rocket = styled.div` 
  height:20%;
  position:absolute;
  bottom:-2%; 
  left:30%; 
  z-index:12;
`
const Strange = styled.div` 
  height:35%;
  position:absolute;
  bottom:-2%; 
  left:10%; 
  z-index:10;

&>:first-child{
  // animation:${float} 4s ease 9s infinite;
}
`
const Witch = styled.div` 
  height:40%;
  position:absolute;
  top:0; 
  left:-2%; 
  z-index:2;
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

const Logo = styled.div
`  
  width: 30vw; 
  position: absolute;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor:pointer;
  transition: all .7s ease-in-out;
  z-index:8;
&>:first-child{ 
  width:full;
  height:full; 
} 
` 

const AboutPage = () => {
  const message = `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aspernatur, aliquid. Distinctio, laboriosam aperiam? Nostrum sit laboriosam a tempore modi, veritatis nobis ipsa eum eligendi magnam in iure maiores deserunt natus?
                Quia quos vel nemo accusamus necessitatibus saepe facilis velit nobis, rerum quis vitae ea quisquam a. Maxime, enim laudantium voluptas recusandae consectetur ipsam soluta error modi doloribus, sunt, quaerat fugit!
                Ullam itaque reprehenderit, quaerat placeat non recusandae optio rem, sed repudiandae magni adipisci perferendis officia tempore perspiciatis ex nostrum. Fugiat excepturi reiciendis exercitationem perferendis labore nemo fugit iste asperiores architecto.
                Eligendi eaque cupiditate porro, quibusdam cum quod? Perferendis quis nam expedita nemo! Ratione doloribus impedit, maiores consectetur, blanditiis doloremque facere unde ipsa voluptatum minima, tempore ipsum perspiciatis facilis consequatur repellendus.
                Possimus aperiam praesentium quos officiis dicta quis quia quibusdam provident incidunt fugiat autem soluta saepe voluptates mollitia, recusandae doloremque, sed exercitationem maiores deleniti corporis! Blanditiis voluptatem asperiores fugiat nemo corporis? `

  const navigate = useNavigate();
  return (
    <div className='about'>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <BigText top={"0%"} right={"0%"} left={"20%"} text={"ABOUT"}/> 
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
        <Logo>
            <motion.img 
            src={logo} alt="spining image" 
            initial={{ 
              scale:0
            }}
            animate={{ 
              scale:1,
              transition:{type: 'tween', duration:1, delay: 1.6}
            }}
          />  
        </Logo>
        <motion.div
          initial={{
            width:'0px', 
            height:'0px', 
            paddingTop:'0px',
            paddingRight:'0px',
            paddingBottom:'0px',
            paddingLeft:'0px',
          }}

          animate={{
            width:'65%',
            height:['0%','70%'], 
            paddingTop:'60px',
            paddingRight:'40px',
            paddingBottom:'60px',
            paddingLeft:'40px',
            transition:{type: 'tween', duration:1, delay: 3}
          }}
          className='absolute top-20 left-70 w-[65%] h-[70%] bg-[#000000a5] text-white rounded-2xl border text-center px-10 py-15 z-10 font-semibold'
        >     
          <motion.div
            initial={{
              display:"none",
            }}
            animate={{
              display:"block",
              transition:{type:'tween', duration:1, delay:4}
            }}
            className='scroll-update overflow-y-auto'
          >
            <SplitText
              text={message}
              className="text-2xl font-semibold text-center"
              delay={50}
              duration={0.1}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />   
          </motion.div> 
        </motion.div>
        <Captain>
          <motion.img 
            className='w-full h-full object-cover' 
            src={captain} 
            alt="" 
            initial={{
                x:300,
                scale:0
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:0.4, delay: 0.2}
            }}
          />
        </Captain> 
        <Vision>
          <motion.img 
            className='w-full h-full object-cover' 
            src={vision} 
            alt="" 
            initial={{
                x:-300,
                scale:0, 
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:0.4, delay: 0.2}
            }}
          />
        </Vision>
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
                transition:{ type: 'tween', duration:0.6, delay: 0.4}
            }}
          />
        </Thor> 
        <Hywkeye>
          <motion.img 
            className='w-full h-full object-cover' 
            src={hywkeye} 
            alt="" 
            initial={{
                x:-300,
                scale:0, 
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:0.6, delay: 0.4}
            }}
          />
        </Hywkeye> 
        <Ironman>
          <motion.img 
            className='w-full h-full object-cover' 
            src={ironman} 
            alt="" 
            initial={{
                x:300,
                scale:0, 
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:0.8, delay: 0.6}
            }}
          />
        </Ironman>
        <Witch>
          <motion.img 
            className='w-full h-full object-cover' 
            src={witch} 
            alt="" 
            initial={{
                x:-300, 
                scale:0
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:0.8, delay: 0.6}
            }}
          />
        </Witch>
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
                transition:{ type: 'tween', duration:1.4, delay: 1.2}
            }}
          />
        </Spiderman> 
        <Thanos>
          <motion.img 
            className='w-full h-full object-cover' 
            src={thanos} 
            alt="" 
            initial={{
                x:-500,
                scale:0, 
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:1, delay: 0.8}
            }}
          />
        </Thanos>
        <Strange>
          <motion.img 
            className='w-full h-full object-cover' 
            src={strange} 
            alt="" 
            initial={{
                x:-500,
                scale:0
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:1, delay: 0.8}
            }}
          />
        </Strange>  
        <Widow>
          <motion.img 
            className='w-full h-full object-cover' 
            src={widow} 
            alt="" 
            initial={{
                x:700,
                scale:0
            }}
            animate={{
                x:0, 
                scale:1,
                transition:{ type: 'tween', duration:1.2, delay: 1}
            }}
          />
        </Widow> 
        <Hulk>
          <motion.img 
            className='w-full h-full object-cover' 
            src={hulk} 
            alt="" 
            initial={{
                x:-700, 
                scale:0.5
            }}
            animate={{
                x:0, 
                scale:1,
                transition:{ type: 'tween', duration:1.2, delay: 1}
            }}
          />
        </Hulk>
        <Groot>
          <motion.img 
            className='w-full h-full object-cover' 
            src={groot} 
            alt="" 
            initial={{
                x:900,
                scale:0
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:1.4, delay: 1.2}
            }}
          />
        </Groot>   
        <Rocket>
          <motion.img 
            className='w-full h-full object-cover' 
            src={rocket} 
            alt="" 
            initial={{
                x:-900,
                scale:0
            }}
            animate={{
                x:0,
                scale:1,
                transition:{ type: 'tween', duration:1.4, delay: 1.2}
            }}
          />
        </Rocket>  
      </div>
    </div>
  )
}

export default AboutPage