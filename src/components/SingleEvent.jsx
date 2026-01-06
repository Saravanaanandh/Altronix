import Galaxy from '@/components/Galaxy'
import React from 'react'
import './../App.css' 
import styled, { keyframes } from 'styled-components'
import {motion} from 'framer-motion'
import round from './../assets/shield.png'  
import thor1 from './../assets/e_thor_1.png'
import thor2 from './../assets/a_thor.png'
import lightning_img1 from './../assets/simple_thunder.png'
import './../App.css'
import SplitText from '@/components/SplitText'
import ShinyText from './ShinyText'
import { useNavigate } from 'react-router-dom'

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
  z-index:10;
&>:first-child{ 
  width:full;
  height:full;
  cursor:pointer;
  animation:${rotate} 4s linear infinite;
} 
`

const Image1 = styled.div` 
  width: 15%;   
  position: absolute;
  bottom: 0;
  left: 0;  
  transition: all .7s ease-in-out;
  z-index:10;
&>:first-child{ 
  width:full;
  height:full;  
} 
`
const float = keyframes`
0%{transform:translateY(-15px);}
50%{transform:translate(-25px,-25px);}
100%{transform:translateY(-15px);}
`

const thunder = keyframes`
0%{
  width:0%;
  height:0%;
  filter: brightness(50); 
}
10%{
  filter: brightness(150);
}
20%{
  filter: brightness(100);
}
25%{
  width:50%;
  height:50%;
}
40%{
  filter: brightness(150);
}

50%{
  width:100%;
  height:100%;
  filter: brightness(200); 
}
60%{
  filter: brightness(150);
}
70%{
  filter: brightness(250);
}
80%{
  filter: brightness(100);
}
90%{
  filter: brightness(200);
} 
100%{ 
  filter: brightness(200); 
}
`
const Image2 = styled.div` 
  width: 25%;   
  position: absolute;
  top: 0;
  right: 0;  
  transition: all .7s ease-in-out;
  z-index:2; 
  animation:${float} 4s ease infinite; 
&>:first-child{ 
  width:full;
  height:full;  
} 
`
const Lightning = styled.div` 
  width: 100%;   
  position: absolute;
  top: -8%;
  left: -10%;  
  transition: all .7s ease-in-out;  
  z-index:1; 
&>:first-child{ 
  width:full;
  height:full;    
  
} 
`


const SingleEvent = () => {
    const message = `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aspernatur, aliquid. Distinctio, laboriosam aperiam? Nostrum sit laboriosam a tempore modi, veritatis nobis ipsa eum eligendi magnam in iure maiores deserunt natus?
                Quia quos vel nemo accusamus necessitatibus saepe facilis velit nobis, rerum quis vitae ea quisquam a. Maxime, enim laudantium voluptas recusandae consectetur ipsam soluta error modi doloribus, sunt, quaerat fugit!
                Ullam itaque reprehenderit, quaerat placeat non recusandae optio rem, sed repudiandae magni adipisci perferendis officia tempore perspiciatis ex nostrum. Fugiat excepturi reiciendis exercitationem perferendis labore nemo fugit iste asperiores architecto.
                Eligendi eaque cupiditate porro, quibusdam cum quod? Perferendis quis nam expedita nemo! Ratione doloribus impedit, maiores consectetur, blanditiis doloremque facere unde ipsa voluptatum minima, tempore ipsum perspiciatis facilis consequatur repellendus.
                Possimus aperiam praesentium quos officiis dicta quis quia quibusdam provident incidunt fugiat autem soluta saepe voluptates mollitia, recusandae doloremque, sed exercitationem maiores deleniti corporis! Blanditiis voluptatem asperiores fugiat nemo corporis? 
                  Possimus aperiam praesentium quos officiis dicta quis quia quibusdam provident incidunt fugiat autem soluta saepe voluptates mollitia, recusandae doloremque, sed exercitationem maiores deleniti corporis! Blanditiis voluptatem asperiores fugiat nemo corporis? `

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
            <Center onClick={()=>navigate('/')}>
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
              <ShinyText
                  text="PRESENTATION"
                  speed={2}
                  delay={0}
                  color="#b5b5b5"
                  shineColor="#ffffff"
                  spread={120}
                  direction="left"
                  yoyo={false}
                  pauseOnHover={false}
                  className='w-full h-[10%] text-3xl font-extrabold pb-5 sticky top-0 z-12'
              />  
              <motion.div
                  initial={{
                  display:"none",
                  }}
                  animate={{
                  display:"block",
                  transition:{type:'tween', duration:1, delay:4}
                  }}
                  className='scroll-update w-full h-[90%] z-10 overflow-y-scroll'
              >   
                  
                  <SplitText
                  text={message}
                  className="text-2xl font-semibold text-center "
                  delay={10}
                  duration={0.01}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.01}
                  rootMargin="-100px"
                  textAlign="center"
                  />   
              </motion.div> 
            </motion.div>
            <Image1>
                <motion.img 
                    src={thor1} 
                    initial={{ 
                    x:-500,
                    y:-500
                    }}
                    animate={{ 
                    x:0,
                    y:0,
                    transition:{type: 'tween', duration:1, delay: 1.4}
                    }}
                /> 
            </Image1>
            <Image2>
                <motion.img 
                  src={thor2} 
                    initial={{ 
                      x:500,
                      y:1200
                    }}
                    animate={{ 
                      x:0,
                      y:0,
                    transition:{type: 'tween', duration:2, delay: 4}
                    }}
                /> 
            </Image2> 
            <Lightning>
                <motion.img 
                  src={lightning_img1} 
                  initial={{ 
                    width:0
                  }}
                  animate={{ 
                  width:'60%',
                  transition:{type: 'tween', duration:5, delay: 4}
                  }}
                  className='animate-pulse brightness-200'
                /> 
            </Lightning> 
        </div>
    </div>
  )
}

export default SingleEvent