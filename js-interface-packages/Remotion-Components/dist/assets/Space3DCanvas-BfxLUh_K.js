var e=`import React, {useMemo} from 'react';\r
import {\r
  Point2D,\r
  Point3D,\r
  projectCavalier3D,\r
  projectOrbit3D,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {Space3DContext, Space3DContextValue, SpaceProjectionMode} from './Space3DContext';\r
\r
export interface Space3DCanvasProps {\r
  children?: React.ReactNode;\r
  projection?: SpaceProjectionMode;\r
  cavalierAngleDeg?: number;\r
  cavalierScale?: number;\r
  yawDeg?: number;\r
  pitchDeg?: number;\r
  focalLength?: number;\r
  scale?: number;\r
  origin?: [number, number];\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const Space3DCanvas: React.FC<Space3DCanvasProps> = ({\r
  children,\r
  projection = 'cavalier',\r
  cavalierAngleDeg = 135,\r
  cavalierScale = 0.55,\r
  yawDeg = 32,\r
  pitchDeg = 22,\r
  focalLength,\r
  scale = 92,\r
  origin,\r
  width = 880,\r
  height = 680,\r
  ariaLabel = '3D spatial geometry canvas',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedOrigin: Point2D = useMemo(\r
    () => (origin ? {x: origin[0], y: origin[1]} : {x: width * 0.48, y: height * 0.68}),\r
    [origin, width, height]\r
  );\r
\r
  const contextValue = useMemo<Space3DContextValue>(() => {\r
    const project = (p: Point3D) => {\r
      if (projection === 'orbit') {\r
        return projectOrbit3D(p, {\r
          yawDeg,\r
          pitchDeg,\r
          focalLength,\r
          scale,\r
          origin: resolvedOrigin,\r
        });\r
      }\r
      return projectCavalier3D(p, {\r
        angleDeg: cavalierAngleDeg,\r
        foreshortening: cavalierScale,\r
        scale,\r
        origin: resolvedOrigin,\r
      });\r
    };\r
\r
    // Faces ordered CCW viewed from outside have negative 2D signed area in SVG (y-down) when facing viewer\r
    const isFaceVisible = (vertices: readonly Point3D[]): boolean => {\r
      if (vertices.length < 3) {\r
        return true;\r
      }\r
      const p0 = project(vertices[0]);\r
      const p1 = project(vertices[1]);\r
      const p2 = project(vertices[2]);\r
      const signedArea2 =\r
        (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);\r
      return signedArea2 < -1e-4;\r
    };\r
\r
    return {\r
      projection,\r
      viewBoxWidth: width,\r
      viewBoxHeight: height,\r
      origin: resolvedOrigin,\r
      scale,\r
      project,\r
      isFaceVisible,\r
    };\r
  }, [\r
    projection,\r
    cavalierAngleDeg,\r
    cavalierScale,\r
    yawDeg,\r
    pitchDeg,\r
    focalLength,\r
    scale,\r
    resolvedOrigin,\r
    width,\r
    height,\r
  ]);\r
\r
  return (\r
    <Space3DContext.Provider value={contextValue}>\r
      <svg\r
        width={width}\r
        height={height}\r
        viewBox={\`0 0 \${width} \${height}\`}\r
        aria-label={ariaLabel}\r
        style={{\r
          display: 'block',\r
          maxWidth: '100%',\r
          height: 'auto',\r
          fontFamily: theme.typography.fontFamily,\r
          ...style,\r
        }}\r
      >\r
        {children}\r
      </svg>\r
    </Space3DContext.Provider>\r
  );\r
};\r
`;export{e as default};