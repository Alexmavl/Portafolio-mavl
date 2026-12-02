---
titulo: Sistema de Gestión Parroquial
resumen: Plataforma parroquial con API, panel web y app móvil para registrar sacramentos, catequesis, agenda litúrgica, familias y la contabilidad de la parroquia.
orden: 1
destacado: true
anio: 2026
rol: Arquitectura y desarrollo full stack
stack: ["NestJS", "TypeScript", "Prisma", "MySQL", "JWT", "React", "React Native", "Expo", "GitHub Actions"]
imagen: ../../assets/proyectos/sistema-sacramental.webp
imagenAlt: Módulo de registro y libros sacramentales con búsqueda por nombre, libro, folio y partida
privado: true
---

## El problema

La administración parroquial vivía en libros físicos y hojas de cálculo sueltas: partidas sacramentales, inscripciones de catequesis, la agenda de celebraciones y las cuentas de la parroquia, cada cosa por su lado.

## Qué construí

Un monorepo con cuatro paquetes que comparten tipos y validaciones:

- **API REST en NestJS** con 13 módulos: sacramentos, catequesis, agenda, celebraciones, Semana Santa, personas, familias, parroquias, usuarios, permisos y gestión económica.
- **Panel web en React + Vite** para el despacho parroquial, con reportes e impresión en PDF.
- **App móvil en React Native + Expo** para los feligreses.
- **Librería compartida** en TypeScript con los DTOs y las reglas de validación que usan los tres.

## Decisiones técnicas

- **Prisma sobre MySQL 8**, con un modelo de datos de más de 90 entidades, vistas, procedimientos almacenados e índices de rendimiento.
- **Seguridad**: JWT con *refresh token*, cookies HttpOnly en la web, contraseñas con bcrypt, Helmet, límite de intentos de inicio de sesión y permisos por rol.
- **API documentada con Swagger**.
- **Pruebas unitarias y end-to-end** con Jest, ejecutadas en **GitHub Actions** contra un MySQL real en Docker.

## Resultado

<!-- TODO (Marvin): agrega aquí el estado actual (en producción, piloto, en qué parroquias) y algún dato medible. -->
Una sola plataforma para el despacho, la catequesis y la contabilidad parroquial, con la misma regla de negocio en la web y en el móvil.
