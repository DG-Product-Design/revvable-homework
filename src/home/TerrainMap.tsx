import { useEffect, useRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { cn } from '../lib/cn';
import { mountTerrainMap } from './terrainMapDrawing';

export interface TerrainMapProps extends ComponentPropsWithRef<'div'> {
  canvasClassName?: string;
}

export function TerrainMap({ children, className, canvasClassName, ...props }: TerrainMapProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => (canvas.current ? mountTerrainMap(canvas.current) : undefined), []);

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading -- Forward native div attributes to the map container.
    <div className={cn('relative isolate bg-[#f6f3e9]', className)} {...props}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 block size-full rounded-[inherit]',
          canvasClassName,
        )}
      />
      {children}
    </div>
  );
}
