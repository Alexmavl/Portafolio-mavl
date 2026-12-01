import type { ReactElement } from "react";
import {
  FaReact,
  FaBootstrap,
  FaDatabase,
  FaMicrosoft,
} from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiSharp,
  SiDotnet,
} from "react-icons/si";

export const techIcons: Record<string, ReactElement> = {
  React: <FaReact className="text-cyan-400" />,
  TypeScript: <SiTypescript className="text-blue-400" />,
  Tailwindcss: <SiTailwindcss className="text-sky-400" />,
  "C#": <SiSharp className="text-purple-400" />,
  ".NET MVC": <SiDotnet className="text-blue-300" />,
  ".NET Core 9": <SiDotnet className="text-blue-300" />,
  "SQL Server": <FaDatabase className="text-red-400" />,
  Encriptación: <FaMicrosoft className="text-gray-400" />,
  "UI/UX": <FaMicrosoft className="text-pink-400" />,
  Kanban: <FaMicrosoft className="text-green-400" />,
  Bootstrap: <FaBootstrap className="text-purple-500" />,
};
