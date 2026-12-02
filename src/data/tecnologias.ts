// Íconos en public/icons/ (Devicon v2.16.0; JWT de Simple Icons 13.21.0).
export interface Tecnologia {
  nombre: string;
  icono: string;
  // Íconos negros o muy oscuros: se aclaran para que se vean sobre el fondo grafito.
  invertir?: boolean;
}

export const tecnologias = {
  csharp: { nombre: "C#", icono: "/icons/csharp.svg" },
  dotnet: { nombre: ".NET", icono: "/icons/dotnet.svg" },
  nodejs: { nombre: "Node.js", icono: "/icons/nodejs.svg" },
  express: { nombre: "Express", icono: "/icons/express.svg", invertir: true },
  nestjs: { nombre: "NestJS", icono: "/icons/nestjs.svg" },
  prisma: { nombre: "Prisma", icono: "/icons/prisma.svg", invertir: true },
  sqlserver: { nombre: "SQL Server", icono: "/icons/sqlserver.svg" },
  postgresql: { nombre: "PostgreSQL", icono: "/icons/postgresql.svg" },
  mysql: { nombre: "MySQL", icono: "/icons/mysql.svg" },
  docker: { nombre: "Docker", icono: "/icons/docker.svg" },
  jwt: { nombre: "JWT", icono: "/icons/jwt.svg", invertir: true },
  react: { nombre: "React", icono: "/icons/react.svg" },
  typescript: { nombre: "TypeScript", icono: "/icons/typescript.svg" },
  javascript: { nombre: "JavaScript", icono: "/icons/javascript.svg" },
  tailwind: { nombre: "Tailwind", icono: "/icons/tailwind.svg" },
  bootstrap: { nombre: "Bootstrap", icono: "/icons/bootstrap.svg" },
  html: { nombre: "HTML", icono: "/icons/html.svg" },
  css: { nombre: "CSS", icono: "/icons/css.svg" },
  jquery: { nombre: "jQuery", icono: "/icons/jquery.svg" },
} as const satisfies Record<string, Tecnologia>;

export type TechId = keyof typeof tecnologias;

export interface GrupoTecnologias {
  titulo: string;
  ids: readonly TechId[];
}

export const gruposStack: readonly GrupoTecnologias[] = [
  { titulo: "backend, datos y devops", ids: ["csharp", "dotnet", "nodejs", "express", "nestjs", "prisma", "sqlserver", "postgresql", "mysql", "docker", "jwt"] },
  { titulo: "frontend", ids: ["react", "typescript", "javascript", "tailwind", "bootstrap", "html", "css", "jquery"] },
];

export const todasLasTecnologias = Object.keys(tecnologias) as TechId[];
