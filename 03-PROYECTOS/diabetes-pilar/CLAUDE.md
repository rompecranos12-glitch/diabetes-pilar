# Diabetes Pilar - Guía de Proyecto

## Stack Tecnológico
- Frontend: Next.js 14 (App Router)
- Estilos: Tailwind CSS v3
- Lenguaje: TypeScript

## Reglas de la Agencia
- **Idioma**: Español rioplatense (o neutro) para commits y código interno, salvo componentes estándar.
- **Commits**: Usar Conventional Commits (`feat`, `fix`, `docs`, etc.). Título máx 50 caracteres.
- **Seguridad**: NUNCA hardcodear API keys. Usar archivos `.env` o `.env.local` configurados en Vercel/Supabase.
- **UI/UX**: Siempre Mobile-First. Priorizar legibilidad y espacios en blanco. Mantener fidelidad a los colores corporativos:
  - Celeste de confianza médica (Primario).
  - Verde vitalidad (Secundario).
  - Naranja acentuado (CTAs).
- **Deploy**: Antes de cada push, correr `npm run build` y asegurar cero errores de lint.

## Comandos Útiles
- **Iniciar Dev**: `npm run dev` o ejecutar `iniciar.bat` en la raíz.
