import React, {useMemo} from 'react';
import {
  Point2D,
  Point3D,
  projectCavalier3D,
  projectOrbit3D,
  useVideoTheme,
} from '@lib/core';
import {Space3DContext, Space3DContextValue, SpaceProjectionMode} from '../contexts/Space3DContext';

export interface Space3DCanvasProps {
  children?: React.ReactNode;
  projection?: SpaceProjectionMode;
  cavalierAngleDeg?: number;
  cavalierScale?: number;
  yawDeg?: number;
  pitchDeg?: number;
  focalLength?: number;
  scale?: number;
  origin?: [number, number];
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const Space3DCanvas: React.FC<Space3DCanvasProps> = ({
  children,
  projection = 'cavalier',
  cavalierAngleDeg = 135,
  cavalierScale = 0.55,
  yawDeg = 32,
  pitchDeg = 22,
  focalLength,
  scale = 92,
  origin,
  width = 880,
  height = 680,
  ariaLabel = '3D spatial geometry canvas',
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedOrigin: Point2D = useMemo(
    () => (origin ? {x: origin[0], y: origin[1]} : {x: width * 0.48, y: height * 0.68}),
    [origin, width, height]
  );

  const contextValue = useMemo<Space3DContextValue>(() => {
    const project = (p: Point3D) => {
      if (projection === 'orbit') {
        return projectOrbit3D(p, {
          yawDeg,
          pitchDeg,
          focalLength,
          scale,
          origin: resolvedOrigin,
        });
      }
      return projectCavalier3D(p, {
        angleDeg: cavalierAngleDeg,
        foreshortening: cavalierScale,
        scale,
        origin: resolvedOrigin,
      });
    };

    // Faces ordered CCW viewed from outside have negative 2D signed area in SVG (y-down) when facing viewer
    const isFaceVisible = (vertices: readonly Point3D[]): boolean => {
      if (vertices.length < 3) {
        return true;
      }
      const p0 = project(vertices[0]);
      const p1 = project(vertices[1]);
      const p2 = project(vertices[2]);
      const signedArea2 =
        (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      return signedArea2 < -1e-4;
    };

    return {
      projection,
      viewBoxWidth: width,
      viewBoxHeight: height,
      origin: resolvedOrigin,
      scale,
      project,
      isFaceVisible,
    };
  }, [
    projection,
    cavalierAngleDeg,
    cavalierScale,
    yawDeg,
    pitchDeg,
    focalLength,
    scale,
    resolvedOrigin,
    width,
    height,
  ]);

  return (
    <Space3DContext.Provider value={contextValue}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-label={ariaLabel}
        style={{
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
          fontFamily: theme.typography.fontFamily,
          ...style,
        }}
      >
        {children}
      </svg>
    </Space3DContext.Provider>
  );
};
