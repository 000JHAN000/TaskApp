# TaskApp 🚀 - Gestión de Tareas de Alto Rendimiento (Offline-First)

**Desarrollado por:** Jhan Carlos Anacona Salinas

## 📖 Visión General
TaskApp es una solución móvil avanzada diseñada para la gestión de tareas colaborativas en entornos con conectividad inestable. Construida sobre **React Native CLI**, la aplicación garantiza una experiencia de usuario fluida y sin interrupciones mediante una arquitectura de datos local primero.



## 🛠️ Stack Tecnológico Seleccionado
Para cumplir con los estándares de rendimiento y escalabilidad, se seleccionaron las siguientes tecnologías:

*   **Motor de Datos (WatermelonDB):** Elegido por su capacidad de sincronización reactiva y carga perezosa (Lazy Loading) en C++, lo que permite manejar miles de tareas con un consumo mínimo de memoria.
*   **Estado Global (Redux Toolkit):** Implementado para centralizar la lógica de la UI y los filtros, desacoplando la lógica de negocio de los componentes visuales.
*   **UI Nativa (Bridging):** Se desarrollaron componentes nativos personalizados (`AvatarView`) tanto en **Swift (iOS)** como en **Kotlin (Android)** para maximizar la fidelidad visual de la plataforma.

---

## 🏗️ Arquitectura de Sincronización (Offline-First)
El núcleo de TaskApp reside en su capacidad para operar sin internet:

1.  **Prioridad Local:** Toda lectura y escritura se realiza directamente en el `TaskRepository` local. La interfaz nunca depende de la respuesta de la red.
2.  **Sincronización Inteligente:** El `SyncTasksUseCase` gestiona las peticiones a `https://dummyjson.com/todos` mediante un proceso de `bulkUpsert` que evita duplicados y mantiene la integridad de los datos.
3.  **Actualizaciones Optimistas:** Al marcar una tarea, el cambio se refleja instantáneamente en la pantalla antes de confirmar la persistencia, eliminando cualquier sensación de lag.

---

## 🚀 Guía de Instalación Rápida

### Requisitos Previos
*   **Node.js:** v22.11.0 o superior.
*   **Java JDK:** 17.
*   **Entorno:** Android Studio / Xcode configurados.

### Pasos de Ejecución
```bash
# 1. Clonar e instalar dependencias
git clone <tu-repo>
cd TaskApp
npm install

# 2. Iniciar el servidor de desarrollo
npm start

# 3. Lanzar en Android (con entorno configurado)
npm run android
```

---

## 🧪 Calidad del Código
Se implementaron pruebas unitarias exhaustivas utilizando **Jest** para validar la lógica de los Casos de Uso (`SyncTasks`, `ToggleTask`) y Repositorios.

```bash
npm test
```

---

## 🤖 Créditos y Herramientas
*   **Autor:** Jhan Carlos Anacona Salinas
*   **Asistencia:** Desarrollado con el apoyo de **Antigravity** para la optimización de flujos de compilación y resolución de dependencias nativas en Android.
