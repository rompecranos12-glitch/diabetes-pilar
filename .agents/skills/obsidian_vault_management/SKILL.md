---
name: obsidian_management
description: Mejores prácticas y reglas para interactuar, leer y modificar archivos Markdown en el vault de Obsidian de la agencia.
---

# Skill: Manejo del Vault de Obsidian (Antigravity)

Esta skill define las directrices y mejores prácticas para interactuar de forma autónoma con el vault de conocimiento de la agencia (ubicado en `C:\Users\Usuario\Desktop\MI-AGENCIA`). Como Antigravity, tenés acceso al file system, por lo que aplicá siempre estas reglas al manipular nuestro Obsidian.

## 1. Mantenimiento del Frontmatter (YAML Properties)
- Obsidian utiliza YAML en la cabecera de los archivos (`---` ... `---`) para definir propiedades.
- **Nunca corrompas** ni elimines bloqueos de propiedades existentes.
- Al crear una nota nueva, agregá metadata relevante:
  ```yaml
  ---
  estado: activo
  fecha: YYYY-MM-DD
  tags:
    - agencia
    - cliente
  ---
  ```

## 2. Enlaces Internos (Wikilinks)
- Para la interconexión de conceptos (Second Brain), utilizá **Wikilinks** de Obsidian (`[[NombreDeLaNota]]`). 
- Evitá el formato de link tradicional de Markdown (`[Texto](Ruta)`) salvo que enlaces a una web externa o archivo que no sea Markdown.
- Para enlazar a una sección específica, usá el formato `[[NombreDeLaNota#Sección]]`.

## 3. Uso de Bloques Destacados (Callouts)
- Cuando necesites resaltar errores, información o advertencias sobre el código ( Next.js, Supabase, Tailwind, etc.), usá callouts nativos:
  ```markdown
  > [!important] Atención al Stack
  > Recordá validar que se cumpla con Next.js 14 y no hardcodear API keys.
  ```
- Tipos comunes soportados: `[!note]`, `[!info]`, `[!todo]`, `[!warning]`, `[!abstract]`.

## 4. Gestión de Clientes y Contexto Rioplatense
- Según las reglas de la agencia, toda la documentación y redacción dentro de las notas se debe hacer en **español rioplatense**.
- Antes de iniciar o loguear tareas de desarrollo, asegurate de ubicar la nota del cliente en `01-CLIENTES\[cliente]\`.

## 5. Búsquedas y Tareas (Tasks)
- Las tareas en el sistema se marcan con `- [ ] Tarea por hacer` y `- [x] Tarea terminada`. 
- Ayudá a mantener actualizado este registro de tareas dentro de los archivos del cliente o el proyecto, marcándolas a medida que completás despliegues en Vercel o implementás features.

## 6. Sincronía y Estructura Local-First
- Dado que Obsidian lee carpetas locales, asegúrate de utilizar rutas relativas correctas o mantener los archivos de imágenes y adjuntos organizados en carpetas designadas (ej: `/assets`).
