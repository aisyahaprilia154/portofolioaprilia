"use client";

import { useState, type ImgHTMLAttributes } from "react";

/** Keeps the photograph's reserved space visible while its bytes load. */
export function SkeletonImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <ImageState key={typeof props.src === "string" ? props.src : undefined} {...props} />;
}

function ImageState({onLoad, onError, className = "", ...props}: ImgHTMLAttributes<HTMLImageElement>) {
  const [state, setState] = useState("loading");
  return <img {...props} className={`skeleton-image ${className}`} data-image-state={state}
    ref={image => { if (image?.complete && image.naturalWidth) setState("ready"); }}
    onLoad={event => {setState("ready"); onLoad?.(event);}}
    onError={event => {setState("error"); onError?.(event);}} />;
}
