---
name: changelog-manager
description: Administra y automatiza las actualizaciones del archivo CHANGELOG.md siguiendo el estándar de la agencia. Usala siempre que vayas a realizar un commit para asegurar que el historial de cambios esté al día.
---

# 📝 Changelog Manager

Esta skill automatiza la documentación de cambios en el proyecto, asegurando que cada commit importante quede registrado en el `CHANGELOG.md` con el formato de la agencia.

## 🛠️ Cuándo usarla
- Antes de realizar cualquier commit.
- Cuando el usuario pide un resumen de cambios recientes.
- Al preparar una nueva versión (release) del proyecto.

## 📋 Proceso de Actualización

Siguiendo el estándar de **Conventional Commits**, mapeamos los tipos de cambios a las secciones del changelog:

- **feat**: `### 🚀 Agregado`
- **fix**: `### 🐛 Corregido`
- **docs**: `### 📚 Documentación`
- **perf / refactor**: `### ⚡ Mejorado`
- **build / chore / ci**: `### ⚙️ Mantenimiento`

### Estructura del CHANGELOG.md

El formato debe seguir el estándar de [Keep a Changelog](https://keepachangelog.com/en/1.0.0/):

```markdown
# Changelog

Todas las novedades importantes de este proyecto serán documentadas en este archivo.
El formato está basado en [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.x.x] - AAAA-MM-DD

### 🚀 Agregado
- Descripción breve del cambio (feat).

### 🐛 Corregido
- Descripción breve del bug arreglado (fix).
```

## 🚀 Flujo de Ejecución

1. **Revisar cambios**: Ejecutá `git status` y `git diff` para entender qué se hizo.
2. **Determinar Versión**:
   - Si es un fix o mantenimiento: Subí el parche (0.0.x).
   - Si es un feat: Subí la minor (0.x.0).
   - Si hay Breaking Changes: Subí la mayor (x.0.0).
3. **Actualizar CHANGELOG.md**:
   - Si el archivo no existe, crealo con el encabezado base.
   - Insertá la nueva versión al principio de la lista (debajo del encabezado).
4. **Hacer el Commit**:
   - Título de max 50 caracteres.
   - Descripción extensa (mínimo 3 líneas).
   - Incluí el archivo `CHANGELOG.md` en el commit.

---
> [!IMPORTANT]
> Siempre hablá en **español rioplatense** dentro de las descripciones del changelog, manteniendo el estilo "copado" de la agencia.
