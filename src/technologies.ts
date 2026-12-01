import type { IconType } from "react-icons";
import {
  FaBootstrap,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiDotnet,
  SiJavascript,
  SiMysql,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type TechId =
  | "csharp"
  | "dotnet"
  | "javascript"
  | "typescript"
  | "react"
  | "tailwind"
  | "bootstrap"
  | "css"
  | "html"
  | "jquery"
  | "sqlserver"
  | "mysql"
  | "nodejs";

export interface Technology {
  label: string;
  Icon: IconType;
  textClass: string;
  // Clase literal (no derivada) para que Tailwind la detecte al compilar.
  hoverBorderClass: string;
}

// Fuente única de ícono, color y nombre de cada tecnología.
export const technologies: Record<TechId, Technology> = {
  csharp: { label: "C#", Icon: SiSharp, textClass: "text-purple-400", hoverBorderClass: "hover:border-purple-400/50" },
  dotnet: { label: ".NET", Icon: SiDotnet, textClass: "text-blue-300", hoverBorderClass: "hover:border-blue-300/50" },
  javascript: { label: "JavaScript", Icon: SiJavascript, textClass: "text-yellow-400", hoverBorderClass: "hover:border-yellow-400/50" },
  typescript: { label: "TypeScript", Icon: SiTypescript, textClass: "text-blue-400", hoverBorderClass: "hover:border-blue-400/50" },
  react: { label: "React", Icon: FaReact, textClass: "text-cyan-400", hoverBorderClass: "hover:border-cyan-400/50" },
  tailwind: { label: "Tailwind", Icon: SiTailwindcss, textClass: "text-sky-400", hoverBorderClass: "hover:border-sky-400/50" },
  bootstrap: { label: "Bootstrap", Icon: FaBootstrap, textClass: "text-purple-500", hoverBorderClass: "hover:border-purple-500/50" },
  css: { label: "CSS", Icon: FaCss3Alt, textClass: "text-blue-500", hoverBorderClass: "hover:border-blue-500/50" },
  html: { label: "HTML5", Icon: FaHtml5, textClass: "text-orange-400", hoverBorderClass: "hover:border-orange-400/50" },
  jquery: { label: "jQuery", Icon: FaCode, textClass: "text-pink-400", hoverBorderClass: "hover:border-pink-400/50" },
  sqlserver: { label: "SQL Server", Icon: FaDatabase, textClass: "text-red-400", hoverBorderClass: "hover:border-red-400/50" },
  mysql: { label: "MySQL", Icon: SiMysql, textClass: "text-teal-400", hoverBorderClass: "hover:border-teal-400/50" },
  nodejs: { label: "Node.js", Icon: FaNodeJs, textClass: "text-green-500", hoverBorderClass: "hover:border-green-500/50" },
};
