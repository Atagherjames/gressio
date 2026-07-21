import COLORS from "@/constants/colors";
import * as React from "react";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

export const UploadArrowIcon = ({
  color = COLORS.red,
  size = 30,
  ...props
}: {
  color?: string;
  size?: number;
  [key: string]: any;
}) => (
  <Svg width={size} height={size} viewBox="0 0 30 30" fill="none" {...props}>
    <G clipPath="url(#clip0_2422_4712)">
      <Path
        d="M5 6.25H25V15H27.5V5C27.5 4.66848 27.3683 4.35054 27.1339 4.11612C26.8995 3.88169 26.5815 3.75 26.25 3.75H3.75C3.41848 3.75 3.10054 3.88169 2.86612 4.11612C2.6317 4.35054 2.5 4.66848 2.5 5V15H5V6.25ZM17.5 18.75H23.75L15 10L6.25 18.75H12.5V26.25H17.5V18.75Z"
        fill={color}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_2422_4712">
        <Rect width="30" height="30" fill="white" transform="matrix(1 0 0 -1 0 30)" />
      </ClipPath>
    </Defs>
  </Svg>
);

export default UploadArrowIcon;
