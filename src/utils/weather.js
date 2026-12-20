import {
  FaCloud,
  FaCloudMoon,
  FaCloudRain,
  FaCloudSun,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { MdCloudySnowing, MdFoggy } from "react-icons/md";
import { BsCloudDrizzleFill, BsCloudLightningFill } from "react-icons/bs";

export function describeWeather(code, isDay = true) {
  if (code === 0) return { label: "Clear", Icon: isDay ? FaSun : FaMoon };
  if (code === 1)
    return { label: "Mostly clear", Icon: isDay ? FaCloudSun : FaCloudMoon };
  if (code === 2)
    return { label: "Partly cloudy", Icon: isDay ? FaCloudSun : FaCloudMoon };
  if (code === 3) return { label: "Overcast", Icon: FaCloud };
  if (code === 45 || code === 48) return { label: "Fog", Icon: MdFoggy };
  if (code >= 51 && code <= 57)
    return { label: "Drizzle", Icon: BsCloudDrizzleFill };
  if (code >= 61 && code <= 67) return { label: "Rain", Icon: FaCloudRain };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { label: "Snow", Icon: MdCloudySnowing };
  if (code >= 80 && code <= 82) return { label: "Showers", Icon: FaCloudRain };
  if (code >= 95) return { label: "Thunderstorm", Icon: BsCloudLightningFill };
  return { label: "Unknown", Icon: FaCloud };
}
