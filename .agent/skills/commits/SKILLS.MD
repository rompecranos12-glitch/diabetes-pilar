---
name: Gestor de Commits de la Agencia
description: Guía y estándar para realizar commits siguiendo Conventional Commits en la agencia.
---

# 🚀 Estándar de Commits de la Agencia

En nuestra agencia digital argentina, laburamos con un estándar claro para que el historial sea legible y profesional. Usamos **Conventional Commits**.

## 📝 Formato General

Cada commit tiene que seguir esta estructura:

```text
<tipo>(<alcance>): <descripción corta (máx 50 caracteres)>

<descripción extensa explicando el por qué de los cambios y qué se hizo exactamente.>

[opcional: notas al pie, como IDs de tareas o breaking changes]
```

## 🛠️ Reglas de Oro

1. **Título Corto:** El resumen no puede pasarse de los **50 caracteres**. Tiene que ser directo al punto.
2. **Descripción Detallada:** Después del título, dejá una línea en blanco y mandale una explicación copada de los cambios. No escatimes en detalles técnicos si lo amerita.
3. **Idioma:** Todo en español (o neutro si el cliente lo pide, pero por defecto el es nuestra marca).

## 🏷️ Tipos de Commits

Chequeá estos tipos antes de mandar el commit:

- `feat`: Un nuevo feature para el usuario final (ej: `feat(ui): agrego modo oscuro al dashboard`).
- `fix`: Arreglo de un bug (ej: `fix(auth): corrijo error de login en móviles`).
- `docs`: Solo cambios en la documentación (ej: `docs(readme): actualizo guía de instalación`).
- `style`: Cambios que no afectan la lógica (espacios, formateo, punto y coma, etc.).
- `refactor`: Cambio de código que no arregla un bug ni agrega un feature.
- `perf`: Cambio de código que mejora el rendimiento.
- `test`: Agregar tests que faltaban o corregir los que ya están.
- `build`: Cambios que afectan el sistema de build o dependencias externas (ej: npm, webpack).
- `ci`: Cambios en los archivos y scripts de configuración de CI (ej: GitHub Actions).
- `chore`: Cambios de mantenimiento que no tocan `src` ni `test`.
- `revert`: Revertir un commit anterior.

## 💡 Ejemplos de uso

### Ejemplo de un feat
```text
feat(api): agrego endpoint de registro de usuarios

Se implementó el endpoint /api/register usando Supabase Auth.
Se agregaron validaciones con Zod para el cuerpo del request y
se configuró el manejo de errores global para respuestas 400.
```

---
> [!TIP]
> Si rompés algo (Breaking Change), poné un `!` después del tipo o aclará en el pie de página con `BREAKING CHANGE:`.