import React, { useEffect, useRef } from 'react';
import { cn } from '../lib/cn';
import { mountTerrainMap } from './terrainMapDrawing';

export function TerrainMap({ children, className, ...props }) {
  const canvas = useRef(null);

  useEffect(() => mountTerrainMap(canvas.current), []);

  return <div className={cn('relative isolate bg-[#f6f3e9]', className)} {...props}>
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 block size-full rounded-[inherit]" />
    {children}
  </div>;
}
