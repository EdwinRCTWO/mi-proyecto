# INNOVA - Sistema de Chat de Soporte

## Descripción
Sistema de chat de soporte técnico desarrollado en Flask que permite la comunicación entre usuarios y encargados de soporte. Incluye autenticación, gestión de sesiones de chat, envío de mensajes en tiempo real y soporte para adjuntos de archivos.

## Tecnologías
- **Backend**: Flask 3.0.0
- **Base de Datos**: SQLite con Flask-SQLAlchemy
- **Frontend**: HTML, CSS, JavaScript vanilla
- **Autenticación**: Werkzeug para hash de contraseñas

## Estructura del Proyecto
```
.
├── app.py                  # Aplicación Flask principal
├── models.py              # Modelos de base de datos (Usuario, Atención, Mensaje)
├── requirements.txt       # Dependencias Python
├── templates/             # Plantillas HTML
│   ├── base.html
│   ├── login.html
│   ├── registro.html
│   ├── chat_usuario.html
│   ├── chat_encargado.html
│   └── historial.html
├── static/               # Archivos estáticos
│   ├── css/
│   │   └── chat.css
│   ├── js/
│   │   └── chat.js
│   └── uploads/          # Archivos subidos por usuarios
└── instance/
    └── database.db       # Base de datos SQLite
```

## Características
- **Autenticación de usuarios**: Login y registro con contraseñas hasheadas
- **Chat en tiempo real**: Actualización automática de mensajes cada 3 segundos
- **Adjuntos de archivos**: Soporte para imágenes, PDFs y archivos ZIP (máx 10MB)
- **Roles de usuario**: Usuarios normales y encargados de soporte
- **Gestión de sesiones**: Panel de encargado para ver todas las atenciones abiertas
- **Historial**: Visualización de atenciones cerradas con filtros

## Credenciales por Defecto
- **Encargado de Soporte**:
  - Email: `encargado@soporte.com`
  - Contraseña: `admin123`

## Configuración en Replit
- **Puerto**: 5000
- **Host**: 0.0.0.0 (configurado para funcionar con el proxy de Replit)
- **Deployment**: Autoscale configurado para producción

## Base de Datos
El sistema utiliza SQLite con tres tablas principales:
- **Usuario**: Almacena información de usuarios y encargados
- **Atención**: Gestiona las sesiones de chat (abiertas/cerradas)
- **Mensaje**: Almacena mensajes con texto y/o archivos adjuntos

## Estado Actual
✅ Aplicación completamente funcional
✅ Dependencias instaladas
✅ Workflow configurado en puerto 5000
✅ Deployment configurado para producción
✅ Base de datos inicializada con usuario encargado por defecto

## Cambios Realizados (Diciembre 2025)
- Importación del proyecto desde GitHub
- Configuración del entorno Replit
- Instalación de Python 3.11 y dependencias
- Configuración de workflow para desarrollo
- Configuración de deployment para producción
- Documentación del proyecto
