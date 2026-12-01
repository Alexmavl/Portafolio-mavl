import type { ReactElement } from "react";
import {
  CodeIcon,
  DatabaseIcon,
  TasksIcon,
} from "./components/Icons";
import { FaLinkedin, FaFacebook, FaGithub, FaWhatsapp } from "react-icons/fa";
import type { TechId } from "./technologies";

export const contactEmail = "marvinv708@gmail.com";

export interface Project {
  id: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  tecnologias: string[];
  icono: ReactElement;
  imagen: string;
  color: string;
  github?: string;
  deploy?: string;
}

export interface Certification {
  id: string;
  titulo: string;
  institucion: string;
  descripcion: string;
  imagen: string;
  fecha: string;
  color: string;
}

export const proyectos: Project[] = [
  {
    id: "porta-tareas",
    titulo: "Portafolio Tareas",
    subtitulo: "TypeScript - Tareas",
    descripcion: `Recopilación de tareas de la Clase Desarrollo Web.`,
    tecnologias: ["React", "TypeScript", "Tailwindcss"],
    icono: <CodeIcon />,
    imagen: "/proyectos/porta-tareas.webp",
    color: "from-purple-500 to-pink-500",
    github: "https://github.com/Alexmavl/Portafolio-Tareas.git",
    deploy: "https://portafolio-tareas.vercel.app",
  },
  {
    id: "poke-api",
    titulo: "API Pokemón",
    subtitulo: "React - Consumo de API",
    descripcion: `Aplicación que consume la API de Pokemón para mostrar información detallada de diferentes pokemones con interfaz moderna y responsiva.`,
    tecnologias: ["React", "TypeScript", "Tailwindcss"],
    icono: <CodeIcon />,
    imagen: "/proyectos/poke-api.webp",
    color: "from-purple-500 to-pink-500",
    github: "https://github.com/Alexmavl/poke-api.git",
  },
  {
    id: "metodos-numericos",
    titulo: "Métodos Numéricos",
    subtitulo: "C# - Equipo de desarrollo",
    descripcion: `Resuelve métodos como Newton-Raphson, Secante, Müller y Gauss Jordan. Inicio de sesión con contraseñas encriptadas y menús interactivos.`,
    tecnologias: ["C#", "Encriptación", "UI/UX"],
    icono: <CodeIcon />,
    imagen: "/proyectos/metodos-numericos.webp",
    color: "from-purple-500 to-pink-500",
    github: "https://github.com/Alexmavl/Proyecto-de-M-todos-Numericos-.git",
  },
  {
    id: "sistema-juridico",
    titulo: "Sistema Jurídico",
    subtitulo: "MVC - .NET Framework",
    descripcion: `Aplicación MVC para gestionar clientes y casos legales. CRUD completo con base de datos en SQL Server y panel administrativo.`,
    tecnologias: ["C#", ".NET MVC", "SQL Server"],
    icono: <DatabaseIcon />,
    imagen: "/proyectos/sistema-juridico.webp",
    color: "from-blue-500 to-cyan-500",
    github: "https://github.com/Alexmavl/SistemaGabinete.git",
  },
  {
    id: "gestor-tareas",
    titulo: "Gestor de Tareas",
    subtitulo: ".NET Core 9 - Kanban",
    descripcion: `Tablero Kanban para organizar tareas, arrastrarlas entre estados y asignarlas a diferentes usuarios. Gestión completa de usuarios y proyectos.`,
    tecnologias: [".NET Core 9", "SQL Server", "Kanban"],
    icono: <TasksIcon />,
    imagen: "/proyectos/gestor-tareas.webp",
    color: "from-green-500 to-teal-500",
    github: "https://github.com/Alexmavl/APITareas.git",
  },
];

export const navItems = [
  { label: "Inicio", sectionId: "inicio" },
  { label: "Sobre Mí", sectionId: "sobre-mi" },
  { label: "Proyectos", sectionId: "proyectos" },
  { label: "Certificaciones", sectionId: "certificaciones" },
  { label: "Contacto", sectionId: "contacto" },
];

export const socialLinks = [
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/marvin-vasquez-27557397/",
    hoverColor: "#005582",
    bgGradient: "from-blue-600 to-blue-700"
  },
  {
    name: "Facebook",
    icon: <FaFacebook />,
    url: "https://www.facebook.com/alexito.vasquez1/",
    hoverColor: "#166FE5",
    bgGradient: "from-blue-500 to-blue-600"
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/Alexmavl",
    hoverColor: "#f0f6fc",
    bgGradient: "from-gray-700 to-gray-800"
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    url: "https://wa.me/50233585075?text=Hola%20Marvin%2C%20vi%20tu%20portafolio%20y%20me%20gustaría%20contactarte.",
    hoverColor: "#128C7E",
    bgGradient: "from-green-500 to-green-600"
  }
];

export const certificaciones: Certification[] = [

   {
    id: "certificado-SQL-Inguat",
    titulo: "Certificado Administración de Bases de Datos Microsoft SQL Server",
    institucion: "El Instituto Técnico de Capacitación y Productividad",
    descripcion: "Certificado que acredita que ha participado en el curso Administración de Bases de Datos Microsoft SQL Server",
    imagen: "/proyectos/constancia-sql-inguat.webp",
    fecha: "2025",
    color: "from-blue-500 to-purple-500"
  },

  {
    id: "certificado-general",
    titulo: "Certificado de Finalización",
    institucion: "freeCodeCamp",
    descripcion: "Certificado que acredita la finalización exitosa del programa de estudios en desarrollo de software.",
    imagen: "/proyectos/certificado-freecodecamp.webp",
    fecha: "2025",
    color: "from-blue-500 to-purple-500"
  },
  {
    id: "intecap-sql",
    titulo: "Certificación SQL",
    institucion: "INTECAP",
    descripcion: "Certificación en SQL y gestión de bases de datos relacionales otorgada por el Instituto Técnico de Capacitación y Productividad.",
    imagen: "/proyectos/certificado-intecap-sql.webp",
    fecha: "2025",
    color: "from-green-500 to-blue-500"
  }
];

// Grilla "Stack Tecnológico" del Hero.
export const heroStack: TechId[] = [
  "csharp",
  "dotnet",
  "javascript",
  "typescript",
  "react",
  "tailwind",
  "nodejs",
  "sqlserver",
  "mysql",
];

// Etiquetas de proyecto que tienen ícono; las demás se muestran solo como texto.
export const projectTagTech: Partial<Record<string, TechId>> = {
  React: "react",
  TypeScript: "typescript",
  Tailwindcss: "tailwind",
  "C#": "csharp",
  ".NET MVC": "dotnet",
  ".NET Core 9": "dotnet",
  "SQL Server": "sqlserver",
};

export interface Skill {
  tech: TechId;
  level: number;
  // Solo cuando el nombre difiere del registro de tecnologías.
  label?: string;
}

export const skills: Skill[] = [
  { tech: "csharp", level: 80 },
  { tech: "dotnet", level: 70, label: ".NET Framework" },
  { tech: "javascript", level: 50 },
  { tech: "typescript", level: 65 },
  { tech: "react", level: 70 },
  { tech: "tailwind", level: 75, label: "TailwindCSS" },
  { tech: "bootstrap", level: 60 },
  { tech: "css", level: 55 },
  { tech: "html", level: 60 },
  { tech: "jquery", level: 30 },
  { tech: "sqlserver", level: 50 },
  { tech: "mysql", level: 50 },
];

export const experience = [
  {
    role: "Analista Programador",
    company: "INGUAT",
    period: "Actualidad",
    description: "Desarrollo en C#, .NET, JavaScript, CSS y SQL Server.",
  },
  {
    role: "Sub Gerente",
    company: "Construmart San José S.A.",
    period: "2015 - 2021",
    description: "Gestión de tienda, inventario, supervisión de personal.",
  },
  {
    role: "Aux. Recursos Humanos",
    company: "Ingenio Magdalena",
    period: "2014 - 2015",
    description: "Gestión de contratos, expedientes y control de cuadrillas.",
  },
  {
    role: "Asesor de Ventas",
    company: "Soporte de Marca S.A.",
    period: "2013 - 2014",
    description: "Asesoría en construcción y gestión de créditos.",
  },
];

export const education = [
  {
    degree: "Ingeniería en Sistemas (5to Año)",
    institution: "Universidad Mariano Gálvez",
    period: "En curso",
  },
  {
    degree: "Perito Contador en Computación",
    institution: "Colegio Miguel Ángel Asturias",
    period: "2010 - 2012",
  },
];
