# Gestor de Solicitudes Internas

## Descripción

Gestor de Solicitudes Internas es una aplicación web que permite registrar, consultar y administrar solicitudes realizadas por diferentes usuarios.

El sistema facilita el seguimiento de cada solicitud mediante tres estados: Pendiente, En proceso y Finalizada.

## Funcionalidades

- Registrar solicitudes con nombre del solicitante, descripción, categoría, fecha y estado.
- Visualizar las solicitudes registradas.
- Editar la información de una solicitud.
- Eliminar solicitudes.
- Cambiar el estado de las solicitudes.
- Buscar solicitudes por nombre del solicitante.
- Filtrar solicitudes por estado.
- Consultar estadísticas de solicitudes totales, pendientes, en proceso y finalizadas.
- Guardar la información utilizando localStorage para conservarla al actualizar o cerrar el navegador.
- Validar los campos del formulario y mostrar mensajes al usuario.

## Tecnologías utilizadas

- HTML5: estructura de la aplicación.
- CSS3: diseño y estilos visuales.
- JavaScript: lógica y funcionalidades.
- localStorage: almacenamiento local de las solicitudes en el navegador.

## Requisitos

- Un navegador web actualizado, como Google Chrome, Microsoft Edge o Firefox.
- Visual Studio Code (opcional, para visualizar y editar el código).

No requiere instalar dependencias adicionales ni configurar un servidor.

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Abrir el archivo `index.html` directamente en un navegador web.
4. Comenzar a registrar y administrar solicitudes.

## Estructura del proyecto

```text
gestor-solicitudes/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Almacenamiento de datos

La aplicación utiliza localStorage del navegador para guardar las solicitudes en formato JSON.

Esto permite conservar la información después de actualizar la página o cerrar y volver a abrir el navegador en el mismo perfil.

Los datos se almacenan localmente en el navegador y no se sincronizan con otros dispositivos.

## Autor

Proyecto desarrollado como prueba técnica para el proceso de selección de practicante de desarrollo de software.