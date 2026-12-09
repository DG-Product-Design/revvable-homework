import { useEffect, useRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { cn } from '../lib/cn';
import { mountTerrainMap } from './terrainMapDrawing';

export type TerrainMapProps = ComponentPropsWithRef<'div'>;

export function TerrainMap({ children, className, ...props }: TerrainMapProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => (canvas.current ? mountTerrainMap(canvas.current) : undefined), []);

  // eslint-disable-next-line react/jsx-props-no-spreading -- The map is a native div with an optional child overlay.
  return <div className={cn('relative isolate bg-[#f6f3e9]', className)} {...props}>
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 block size-full rounded-[inherit]" />
    {children}
  </div>;
}
