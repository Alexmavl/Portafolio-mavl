import type { ImageMetadata } from "astro";
import fotoPerfil from "../assets/perfil/foto-perfil.webp";
import constanciaSqlInguat from "../assets/certificados/constancia-sql-inguat.webp";
import certificadoIntecapSql from "../assets/certificados/certificado-intecap-sql.webp";
import certificadoFreecodecamp from "../assets/certificados/certificado-freecodecamp.webp";

// Fuente única de los datos personales: el hero, el código, el SEO y el contacto leen de aquí.
export const perfil = {
  nombre: "Marvin Alexander Vásquez López",
  nombreCorto: "Marvin Vásquez",
  rol: "Desarrollador de Software",
  empresa: "INGUAT",
  ciudad: "Guazacapán",
  pais: "Guatemala",
  ubicacion: "Guazacapán, Guatemala",
  carrera: "Ing. en Sistemas",
  estadoEstudios: "Pensum cerrado",
  universidad: "Universidad Mariano Gálvez",
  universidadSigla: "UMG",
  estudios: "Ing. en Sistemas · UMG (pensum cerrado)",
  filosofia: "Siempre aprendiendo algo nuevo",
  disponible: true,
  email: "marvinv708@gmail.com",
  cv: "/marvin-vasquez-cv.pdf",
  foto: fotoPerfil,
} as const;

export const redes = {
  linkedin: { nombre: "LinkedIn", icono: "linkedin", url: "https://www.linkedin.com/in/marvin-vasquez-27557397/", usuario: "in/marvin-vasquez-27557397" },
  github: { nombre: "GitHub", icono: "github", url: "https://github.com/Alexmavl", usuario: "github.com/Alexmavl" },
  whatsapp: {
    nombre: "WhatsApp",
    icono: "whatsapp",
    url: "https://wa.me/50233585075?text=Hola%20Marvin%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte.",
  },
} as const;

// Stack tal como aparece en la ventana de código del hero (Perfil.cs).
export const stackPorArea = {
  Backend: ["C#", ".NET", "Node.js", "Express", "NestJS"],
  Datos: ["SQL Server", "PostgreSQL", "MySQL", "Prisma"],
  Frontend: ["React", "TypeScript", "Tailwind"],
  Seguridad: ["JWT"],
  DevOps: ["Docker"],
} as const;

export interface Puesto {
  periodo: string;
  cargo: string;
  empresa: string;
  descripcion: string;
}

export const experiencia: readonly Puesto[] = [
  { periodo: "Actualidad", cargo: "Desarrollador de Software", empresa: "INGUAT", descripcion: "Levantamiento de requerimientos, diseño, desarrollo, pruebas y despliegue a producción. Experiencia en backend con C#, .NET y SQL Server, y frontend con JavaScript y CSS." },
  { periodo: "2015 – 2021", cargo: "Sub Gerente", empresa: "Construmart San José S.A.", descripcion: "Gestión de tienda, inventario y supervisión de personal." },
  { periodo: "2014 – 2015", cargo: "Aux. Recursos Humanos", empresa: "Ingenio Magdalena", descripcion: "Gestión de contratos, expedientes y control de cuadrillas." },
  { periodo: "2013 – 2014", cargo: "Asesor de Ventas", empresa: "Soporte de Marca S.A.", descripcion: "Asesoría en construcción y gestión de créditos." },
];

export interface Estudio {
  periodo: string;
  titulo: string;
  institucion: string;
}

export const educacion: readonly Estudio[] = [
  { periodo: "Pensum cerrado", titulo: "Ingeniería en Sistemas", institucion: perfil.universidad },
  { periodo: "2010 – 2012", titulo: "Perito Contador en Computación", institucion: "Colegio Miguel Ángel Asturias" },
];

export interface Certificacion {
  titulo: string;
  institucion: string;
  detalle: string;
  imagen: ImageMetadata;
}

export const certificaciones: readonly Certificacion[] = [
  { titulo: "Administración de SQL Server", institucion: "INTECAP", detalle: "2026 · 80 horas", imagen: constanciaSqlInguat },
  { titulo: "Certificación SQL", institucion: "INTECAP", detalle: "2025", imagen: certificadoIntecapSql },
  { titulo: "Certificado de Finalización", institucion: "freeCodeCamp", detalle: "2025", imagen: certificadoFreecodecamp },
];

export const ANIO_PRIMER_EMPLEO = 2013;
