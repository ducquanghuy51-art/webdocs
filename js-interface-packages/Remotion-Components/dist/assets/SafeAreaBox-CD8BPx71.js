var e=`import React from 'react';\r
import {\r
  computeStageSafeInsets,\r
  StageSafeAreaPreset,\r
  useStageContext,\r
} from './StageLayout';\r
\r
export interface SafeAreaBoxProps {\r
  children: React.ReactNode;\r
  safeArea?: StageSafeAreaPreset;\r
  extraPadding?: number;\r
  align?: 'stretch' | 'center' | 'start' | 'end';\r
  justify?: 'center' | 'start' | 'end' | 'space-between';\r
  style?: React.CSSProperties;\r
}\r
\r
const mapFlexAlign = (\r
  val: NonNullable<SafeAreaBoxProps['align']>\r
): React.CSSProperties['alignItems'] => {\r
  if (val === 'start') return 'flex-start';\r
  if (val === 'end') return 'flex-end';\r
  return val;\r
};\r
\r
const mapFlexJustify = (\r
  val: NonNullable<SafeAreaBoxProps['justify']>\r
): React.CSSProperties['justifyContent'] => {\r
  if (val === 'start') return 'flex-start';\r
  if (val === 'end') return 'flex-end';\r
  return val;\r
};\r
\r
export const SafeAreaBox: React.FC<SafeAreaBoxProps> = ({\r
  children,\r
  safeArea,\r
  extraPadding = 0,\r
  align = 'stretch',\r
  justify = 'center',\r
  style,\r
}) => {\r
  const stage = useStageContext();\r
  const insets =\r
    safeArea !== undefined\r
      ? computeStageSafeInsets(stage.width, stage.height, safeArea)\r
      : stage.safeInsets;\r
\r
  return (\r
    <div\r
      data-safe-area-box={safeArea ?? stage.safeArea}\r
      style={{\r
        width: '100%',\r
        height: '100%',\r
        boxSizing: 'border-box',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        paddingTop: insets.top + extraPadding,\r
        paddingRight: insets.right + extraPadding,\r
        paddingBottom: insets.bottom + extraPadding,\r
        paddingLeft: insets.left + extraPadding,\r
        position: 'relative',\r
        zIndex: stage.zLayers.content,\r
        ...style,\r
      }}\r
    >\r
      <div\r
        data-safe-area-content=""\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          flex: 1,\r
          minHeight: 0,\r
          display: 'flex',\r
          flexDirection: 'column',\r
          alignItems: mapFlexAlign(align),\r
          justifyContent: mapFlexJustify(justify),\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};