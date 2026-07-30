import * as React from "react"
import Svg, { SvgProps, Path, Defs, LinearGradient, Stop } from "react-native-svg"

const StudyAIIcon = (props: SvgProps) => (
  <Svg width={21} height={15} viewBox="0 0 21 15" fill="none" {...props}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.6614 0.363281H18.735H20.2078V3.0954H18.735V11.5052H20.2078V14.2373H18.735H15.6614H14.21V11.5052H15.6614V3.0954H14.21V0.363281H15.6614Z"
      fill={props.color || "url(#paint0_linear_3800_13067)"}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.55757 3.35114L8.27689 2.07044L6.1851 0L4.09333 2.07044L2.83398 3.35114L4.90442 5.44288L6.1851 4.16225L7.46578 5.44288L9.55757 3.35114Z"
      fill={props.color || "#563CF9"}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.5176 13.0417C8.10566 15.4536 4.22092 15.4536 1.80896 13.0417C-0.602988 10.6297 -0.602988 6.74496 1.80896 4.33301L3.72999 6.25402C2.38528 7.59874 2.38528 9.7759 3.72999 11.1206C5.07471 12.4653 7.25187 12.4653 8.59659 11.1206C9.9413 9.7759 9.9413 7.59874 8.59659 6.25402L10.5176 4.33301C12.9296 6.74496 12.9296 10.6297 10.5176 13.0417Z"
      fill={props.color || "url(#paint1_linear_3800_13067)"}
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_3800_13067"
        x1={18.4065}
        y1={-4.40686}
        x2={5.62492}
        y2={-1.5497}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#111827" />
        <Stop offset={1} stopColor="#563CF9" />
      </LinearGradient>
      <LinearGradient
        id="paint1_linear_3800_13067"
        x1={8.62456}
        y1={0.716865}
        x2={-11.5479}
        y2={12.9416}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#111827" />
        <Stop offset={1} stopColor="#563CF9" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default StudyAIIcon
