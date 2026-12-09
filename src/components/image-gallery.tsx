'use client';

import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRef, useState } from 'react';
import type { ProjectImage } from '@/data/projects';

const zoomLevels = [1, 1.5, 2, 3];
const GalleryImage = dynamic(() => import('./gallery-transition').then((module) => module.GalleryImage));

export function ImageGallery({ images, title, triggerLabel }: { images: ProjectImage[]; title: string; triggerLabel?: string }) {
  const lightbox = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(0);
  const [opened, setOpened] = useState(false);
  const current = images[index];
  if (!current) return null;

  function open(button: HTMLButtonElement, position: number) {
    trigger.current = button;
    setIndex(position);
    setZoom(0);
    setOpened(true);
    lightbox.current?.showModal();
    closeButton.current?.focus();
  }

  function move(offset: number) {
    setIndex((active) => (active + offset + images.length) % images.length);
    setZoom(0);
    viewport.current?.scrollTo(0, 0);
  }

  function setZoomLevel(level: number) {
    setZoom(Math.max(0, Math.min(zoomLevels.length - 1, level)));
    if (level === 0) viewport.current?.scrollTo(0, 0);
  }

  return <>
    {triggerLabel ? <button type="button" className="button button-outline gallery-trigger" onClick={(event) => open(event.currentTarget, 0)}><Maximize2 size={16} aria-hidden /> {triggerLabel}</button> : <div className="gallery-grid" aria-label={title}>
      {images.map((image, position) => <button key={image.src} type="button" className="gallery-preview" data-scroll-reveal="" onClick={(event) => open(event.currentTarget, position)} aria-label={`Enlarge ${image.alt}`}>
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 380px" />
        <span aria-hidden="true"><Maximize2 size={16} /></span>
      </button>)}
    </div>}
    <dialog ref={lightbox} className="lightbox" aria-label={title} onClose={() => { setOpened(false); trigger.current?.focus(); }} onClick={(event) => {
      if (event.currentTarget === event.target) lightbox.current?.close();
    }} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft' && zoom === 0 && images.length > 1) { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight' && zoom === 0 && images.length > 1) { event.preventDefault(); move(1); }
      if (event.key === '+' || event.key === '=') { event.preventDefault(); setZoomLevel(zoom + 1); }
      if (event.key === '-') { event.preventDefault(); setZoomLevel(zoom - 1); }
    }}>
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <span role="status">{index + 1} / {images.length} <span className="lightbox-zoom">{zoomLevels[zoom] * 100}%</span></span>
          <div>
            <button type="button" className="icon-button" aria-label="Zoom out" aria-disabled={zoom === 0} onClick={() => setZoomLevel(zoom - 1)}><ZoomOut size={19} aria-hidden /></button>
            <button type="button" className="icon-button" aria-label="Zoom in" aria-disabled={zoom === zoomLevels.length - 1} onClick={() => setZoomLevel(zoom + 1)}><ZoomIn size={19} aria-hidden /></button>
            <button ref={closeButton} type="button" className="icon-button" aria-label="Close image viewer" onClick={() => lightbox.current?.close()}><X size={20} aria-hidden /></button>
          </div>
        </div>
        <div className="lightbox-viewport" ref={viewport} tabIndex={0} aria-label="Image view. Scroll to inspect when zoomed.">
          {opened && <GalleryImage key={current.src} image={current} zoom={zoomLevels[zoom]} />}
        </div>
        <div className="lightbox-bar lightbox-caption">
          <p>{current.alt}</p>
          {images.length > 1 && <div><button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden /></button><button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={19} aria-hidden /></button></div>}
        </div>
      </div>
    </dialog>
  </>;
}
