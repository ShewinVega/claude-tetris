---
description: Muestra el clima actual (por IP, o de una ciudad si se pasa como argumento)
argument-hint: [ciudad]
---

Usá la skill `weather-local` (lee `.claude/skills/weather-local/SKILL.md` si no la tenés cargada) y corré con Bash:

```bash
node .claude/skills/weather-local/assets/weather.js $ARGUMENTS
```

Mostrale al usuario la salida del script tal cual. Si falla, mostrá el error real, no inventes un clima.
