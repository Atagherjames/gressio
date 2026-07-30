import * as React from "react"
import Svg, { SvgProps, Path, Defs, LinearGradient, Stop } from "react-native-svg"

const ChatIcon = (props: SvgProps) => (
  <Svg width={20} height={18} viewBox="0 0 20 18" fill="none" {...props}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.30432 17.0262C2.24349 16.7914 3.63089 16.0657 4.63409 15.6388C6.87529 14.6783 5.87209 15.0412 8.24136 15.3827C17.9532 16.7914 24.1432 7.29304 16.5018 1.9782C12.2755 -0.946025 6.0215 -0.583176 2.26483 2.76795C0.0236335 4.753 -0.936867 8.29627 1.17626 11.3486C1.56046 11.9035 1.81659 12.2023 1.966 12.9921C2.28617 14.6783 1.66718 15.7028 1.30432 17.0262ZM5.25309 6.6527C4.95427 6.78077 4.76217 6.86617 4.59141 7.20768C4.05779 8.27492 5.16772 9.3635 6.2563 8.87257C7.57967 8.25357 6.74722 5.99101 5.25309 6.6527ZM9.37262 6.58867C7.85715 7.14363 8.58288 9.47017 10.2478 8.89387C11.6779 8.40294 10.9308 6.0337 9.37262 6.58867ZM13.5349 6.5673C11.934 6.9942 12.617 9.38484 14.2392 8.9366C15.712 8.53105 15.1571 6.14041 13.5349 6.5673Z"
      fill={props.color || "url(#paint0_linear_3800_13046)"}
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_3800_13046"
        x1={13.9431}
        y1={-5.85389}
        x2={-18.6925}
        y2={13.8974}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#111827" />
        <Stop offset={1} stopColor="#563CF9" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default ChatIcon
