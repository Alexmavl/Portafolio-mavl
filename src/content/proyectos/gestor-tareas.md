---
titulo: Gestor de Tareas
resumen: Tablero Kanban para organizar tareas, moverlas entre estados y asignarlas a distintos usuarios, con gestión de usuarios y proyectos.
orden: 2
destacado: true
rol: Desarrollo full stack
stack: [".NET Core 9", "C#", "SQL Server"]
imagen: ../../assets/proyectos/gestor-tareas.webp
imagenAlt: Tablero Kanban con columnas Pendientes, En progreso y Terminada
privado: true
---

## El problema

Repartir trabajo por correo o en hojas de cálculo hace perder de vista quién hace qué y en qué estado está cada tarea. Hacía falta un lugar único para ver el avance de un proyecto de un vistazo.

## Qué construí

Un tablero Kanban con columnas por estado: **Pendientes**, **En progreso** y **Terminada**. Cada tarea se mueve entre columnas y se asigna a un usuario.

- Gestión de usuarios y de proyectos.
- Tareas con estado, responsable y fecha de creación.
- Persistencia en SQL Server a través de una API en .NET Core 9.

<!-- TODO (Marvin): agrega aquí los retos técnicos y lo que aprendiste, por ejemplo cómo resolviste el arrastre entre columnas o la autenticación. -->

## Resultado

Un tablero funcional que centraliza el seguimiento de tareas por proyecto.
