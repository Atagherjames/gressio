import * as React from "react";
import Svg, { Path } from "react-native-svg";

const HomeIcon = ({ width = 19, height = 20, color = "#111827", ...props }) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 19 20"
    fill="none"
    {...props}
  >
    <Path
      d="M16.9125 7.5L18.825 9.4125L17.5 10.7375L9.4125 2.65L1.325 10.7375L0 9.4125L9.4125 0L14.4125 5V2.5H16.9125V7.5ZM9.4125 4.425L16.9125 11.9125V19.375H1.9125V11.9125L9.4125 4.425ZM11.9125 18.125V11.875H6.9125V18.125H11.9125Z"
      fill={color}
    />
  </Svg>
);

export default HomeIcon;
