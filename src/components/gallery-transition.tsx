'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import type { ProjectImage } from '@/data/projects';

export function GalleryImage({ image, zoom }: { image: ProjectImage; zoom: number }) {
  const reduced = useReducedMotion();
  return <motion.div className="lightbox-image" initial={reduced ? false : { opacity: 0.65 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.18 }} style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
    <Image src={image.src} alt={image.alt} fill unoptimized />
  </motion.div>;
}
