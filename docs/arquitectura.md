# Arquitectura

## Carpetas

```
src/
  app/         Pantallas y navegación (Expo Router). Solo conectan, sin lógica.
  features/    Una carpeta por capacidad: lessons, simulator, challenges, review.
  engine/      Simulación en TypeScript puro. Sin React ni Expo.
  content/     Lecciones en JSON y sus tipos.
  ui/          Componentes y tema compartidos.
  lib/         Almacenamiento e integraciones externas.
assets/        Iconos, fuentes, videos.
docs/          Decisiones.
```

## Dependencias permitidas

```
app -> features -> engine, content, ui, lib
```

- `engine` y `content` no importan nada de las otras carpetas.
- Un feature no importa de otro. Lo compartido baja a `ui`, `lib` o `engine`.
- Dentro de `engine`, los imports relativos llevan `.ts` para que `node --test` los resuelva.

## El nivel

Ver (reel) -> Romper (simulador) -> Decidir (reto) -> Repasar.

## Decisiones

- Expo (SDK 58) con Expo Router: un código para iOS y Android.
- Sin backend al inicio: progreso en el teléfono.
- Contenido versionado en el repo.
- Pruebas del motor con `node --test`, sin dependencias extra.

## Pendiente

- Dónde se alojan los videos (dentro de la app o en un CDN).
- Formato completo de una lección (nodos del diagrama, retos, preguntas).
