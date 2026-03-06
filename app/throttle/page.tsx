'use client'

import { useThrottle } from '@/hooks/useThrottle';
import React, { useEffect, useState } from 'react'

const LearnThrottle = () => {
    const [top,setTop]= useState(0);
    const throttleValue = useThrottle(top,1000);

    useEffect(()=>{
        const handleScroll=()=>{setTop(window.scrollY)}
        document.addEventListener("scroll",handleScroll);
        return ()=>{
            window.removeEventListener('scroll',handleScroll);
        }
    },[])
  return (
    <div style={{height:'1000rem'}}>
        <div style={{position:'fixed',top:'0rem'}}>
    <h2>throttling in action </h2>
    <h3>Normal: {top}</h3>
    <hr/>
    <h3>throttle: {throttleValue}</h3>
    </div>
    </div>
  )
}

export default LearnThrottle