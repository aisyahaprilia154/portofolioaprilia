"use client";

import { SkeletonImage } from "./skeleton-image";
import {useRef,useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {ArrowLeft,ArrowRight,Maximize2,X} from "lucide-react";

export function ExperiencePhoto({src,photos,title}:{src?:string;photos?:string[];title:string}) {
  const images=photos?.length?photos:src?[src]:[];
  const dialog=useRef<HTMLDialogElement>(null),moved=useRef(false);
  const [index,setIndex]=useState(0),reduce=useReducedMotion(),count=images.length;
  if(!count)return null;
  const step=(d:number)=>setIndex(old=>(old+d+count)%count);
  const controls=<div className="album-controls">
    {count>1&&<button aria-label={"Previous photo · "+title} onClick={()=>step(-1)}><ArrowLeft size={17}/></button>}
    <span role="status" aria-live="polite" aria-atomic="true">{index+1} / {count}</span>
    {count>1&&<button aria-label={"Next photo · "+title} onClick={()=>step(1)}><ArrowRight size={17}/></button>}
  </div>;
  return <div className={count>1?"experience-album multiple":"experience-album"} role="group" aria-label={title+" · photo album"}
    onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();e.stopPropagation();step(e.key==="ArrowLeft"?-1:1)}}}>
    <motion.div className="album-stack" onPointerDownCapture={()=>{moved.current=false}}
      onPan={(_,info)=>{if(Math.abs(info.offset.x)>8)moved.current=true}}
      onPanEnd={(_,info)=>{if(Math.abs(info.offset.x)>40&&Math.abs(info.offset.x)>Math.abs(info.offset.y))step(info.offset.x<0?1:-1)}}>
      {images.map((image,i)=>{
        const depth=(i-index+count)%count;
        return <motion.div className="album-print" key={image} aria-hidden={depth!==0} initial={false}
          style={{zIndex:count-depth}}
          animate={{x:depth===0?0:depth===1?9:-7,y:depth===0?0:-6,rotate:depth===0?0:depth===1?4:-4,scale:depth===0?1:.96,opacity:depth<3?1:0}}
          transition={{duration:reduce?0:.55,ease:[.22,1,.36,1]}}>
          <SkeletonImage src={image} alt={title+" · photo "+(i+1)} loading="lazy" draggable={false}/>
        </motion.div>
      })}
      <button className="album-hit" aria-label={(count>1?"Show next photo · ":"View photo · ")+title}
        onClick={e=>{if(e.detail&&moved.current)return;if(count>1)step(1);else dialog.current?.showModal()}}/>
    </motion.div>
    <div className="album-toolbar">{controls}<button className="album-expand" aria-label={"View full album · "+title} onClick={()=>dialog.current?.showModal()}><Maximize2 size={14}/>View full image</button></div>
    <dialog className="photo-dialog" ref={dialog} aria-label={title} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <button className="photo-close" autoFocus aria-label="Close image" onClick={()=>dialog.current?.close()}><X/></button>
      <SkeletonImage src={images[index]} alt={title+" · full photo "+(index+1)}/>
      <p>{title}</p>{controls}
    </dialog>
  </div>;
}
