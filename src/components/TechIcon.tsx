import type { FC } from "react";
import { technologies, type TechId } from "../technologies";

interface TechIconProps {
  id: TechId;
}

const TechIcon: FC<TechIconProps> = ({ id }) => {
  const { Icon, textClass } = technologies[id];
  return <Icon className={textClass} aria-hidden="true" />;
};

export default TechIcon;
