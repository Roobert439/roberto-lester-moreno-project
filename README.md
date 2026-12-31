# Roberto Lester Moreno Project

Aplicación sencilla para mostrar ideas de proyectos STEAM. Cuenta con una versión móvil y otra web, que comparten el servicio de proyectos. La aplicación móvil se generó con la plantilla oficial `@nativescript/template-drawer-navigation-ng`, sucesora de la plantilla indicada en el curso.

## Cómo iniciar

Requisitos: Node.js, npm y NativeScript; para la aplicación móvil se necesita el entorno de Android o iOS configurado.

```bash
npm install
npm run web
npx ns run android
# En macOS con Xcode:
npx ns run ios
```

Para comprobar el código y compilar la versión web:

```bash
npm run check
npm run web:build
```

## Evidencias para la evaluación

1. Plantilla con menú lateral: `src/app/app.component.html`, `src/app/app-routing.module.ts`.
2. Dos componentes nuevos: `src/app/proyectos/lista.component.ts` y `acerca.component.ts`.
3. Módulo de funcionalidad: `src/app/proyectos/proyectos.module.ts`.
4. Rutas propias del módulo: `src/app/proyectos/proyectos-routing.module.ts`.
5. Integración con el menú lateral: enlace a `/proyectos` en `src/app/app.component.html`.
6. Servicio inyectable global: `src/app/proyectos/proyectos.service.ts` (`providedIn: 'root'`), usado en la pantalla de proyectos y en la versión web.
7. Lista con `*ngFor`: `src/app/proyectos/lista.component.html` y `web/main.ts`.
8. Estilos CSS por plataforma: `src/app/proyectos/lista.component.css` usa las clases `ns-android` y `ns-ios`; también se incluyen `src/app.android.scss` y `src/app.ios.scss`.
9. Ícono propio en recursos Android: `App_Resources/Android/src/main/res/drawable/ic_steam.xml`, utilizado en la pantalla de proyectos para Android.
10. Asignación exclusiva para Android: `src/app/proyectos/lista.component.ts`, dentro de `if (isAndroid)`.

La carpeta `web/` contiene la interfaz web en Angular. La aplicación móvil usa vistas nativas propias y el mismo servicio de datos.

## Limitaciones de pruebas

Se comprobó TypeScript y la compilación web. La prueba de Android e iOS depende de tener sus respectivos SDK y dispositivos o emuladores disponibles. El ícono personalizado es un recurso de imagen de Android dentro de la aplicación; no sustituye los íconos de instalación de ambos sistemas.
