---
name: weather-local
description: >
  Obtiene el clima actual detectando la ubicación por IP pública, vía wttr.in (sin API key).
  Trigger: Cuando el usuario pide el clima, la temperatura actual, o un chequeo rápido del tiempo desde la terminal.
license: Apache-2.0
metadata:
  author: edwin
  version: "1.0"
---

## When to Use

- Usuario pide el clima actual sin dar ciudad → se detecta por IP pública automáticamente.
- Usuario quiere un check rápido de temperatura/condición desde la terminal, sin configurar API keys.

## Critical Patterns

- Fuente: [wttr.in](https://wttr.in) — gratuito, sin API key.
- Formato: `?format=j1` (JSON), nunca el ASCII-art por defecto — es el único formato parseable de forma confiable.
- Ubicación: omitir el nombre de ciudad en la URL → wttr.in detecta la ubicación por IP pública. Si el usuario da una ciudad explícita, se pasa como argumento y tiene prioridad.
- Ejecutar con Node (usa `fetch` nativo, Node ≥18, sin dependencias que instalar).
- Si la petición falla (sin red, wttr.in caído, rate limit), reportar el error tal cual — nunca inventar o cachear un clima falso de respaldo.

## Code Examples

```bash
node assets/weather.js              # ubicación detectada por IP
node assets/weather.js "Rosario"    # ciudad explícita, sin acentos/espacios raros
```

## Commands

```bash
node .claude/skills/weather-local/assets/weather.js
```

## Resources

- **Script**: [assets/weather.js](assets/weather.js) — fetch a wttr.in + formateo de salida.
