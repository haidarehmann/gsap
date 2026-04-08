import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {

  const boxRef = useRef()

  useGSAP(() => {
       gsap.from('.scroll-box' , {
        scrollTrigger: '.scroll-box',
        y:100,
        opacity:0,
        duration:1,
        stagger:0.4,
        ease:'power2.out'
       })

  })
  return (
      <div className="center" style={{ padding:"20px 0"}}>
     <div className="scroll-box ">1</div>
     <div className="scroll-box">2</div>
     <div className="scroll-box">3</div>
     <div className="scroll-box ">4</div>
     <div className="scroll-box">5</div>
     <div className="scroll-box">6</div>
     <div className="scroll-box ">7</div>
     <div className="scroll-box">8</div>
     <div className="scroll-box">9</div>


      </div>
  );
};

export default App;