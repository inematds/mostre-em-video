# Playbook · Muéstralo en video, de una carpeta vacía a un kit funcional

Para quienes quieren armar su propio kit «muéstralo en video + solicitud con límites» o adaptarlo para su equipo.

## 1. Árbol de carpetas

```
mostre-em-video/
├── kit/
│   ├── index.html            # generador en el navegador
│   ├── montador.js           # montarPedido() — navegador y Node
│   ├── teste.js              # pruebas (node kit/teste.js)
│   ├── pedido-video.txt      # solicitud para enviar junto con el video
│   ├── pedido-com-limite.txt # ejemplo de las tres partes
│   └── roteiro-gravacao.md   # lista de verificación para grabar
└── guia/                     # página para personas sin experiencia técnica (PT, en/, es/)
```

## 2. Pasos

1. **Crea la carpeta e inicializa Git** con `mkdir mostre-em-video && cd mostre-em-video && git init`.
2. **Escribe la solicitud que acompaña al video** (`kit/pedido-video.txt`). Como regla de oro, la IA dice primero qué vio y oyó, en qué segundo ocurrió cada cosa y qué no pudo ver. Solo después propone una causa. Indícale que necesita tu aprobación antes de hacer cambios en el sistema.
3. **Escribe la guía de grabación** (`kit/roteiro-gravacao.md`). Incluye qué hacer antes (cerrar lo que no importa, ocultar los datos y activar el sonido), durante la grabación (decir qué intentas hacer, señalar «fue aquí» y repetir si algo desaparece rápido) y al enviar el video.
4. **Escribe el generador** (`kit/montador.js`). Recibe `{pronto, naoMexer, parar, video}` y devuelve `{ok, faltando, avisos, texto}`. Solo genera la solicitud si están las tres partes. Parte 3 sin palabra de parada → aviso.
5. **Ejecuta las pruebas.** `node kit/teste.js` debe mostrar `6 casos passaram`.
6. **Crea la página del generador** (`kit/index.html`) con tres campos y los botones Generar y Copiar. La página carga `montador.js`.
7. **Abre la página en local** con `python3 -m http.server 8092 --bind 127.0.0.1` y pruébala en `http://127.0.0.1:8092/kit/`.

## 3. Prompt para armar el kit con Claude Code o Codex

```text
Quiero armar un kit con tres piezas en una carpeta nueva llamada mostre-em-video:
1. kit/pedido-video.txt: una solicitud para enviar junto con una grabación de pantalla. La IA debe decir primero
   qué vio y oyó, en qué segundo ocurrió cada cosa y qué no pudo ver. Solo después debe proponer las causas probables.
   No hagas ningún cambio sin mi aprobación.
2. kit/roteiro-gravacao.md: una lista de verificación para grabar entre 30 y 90 segundos del problema sin exponer datos personales.
3. kit/montador.js + kit/index.html: un generador de solicitudes con límites (qué quiero que quede listo, qué no se debe
   tocar y cuándo hay que detenerse). Si falta una de las tres partes, no genera la solicitud. Escribe las pruebas en
   kit/teste.js y ejecútalas con Node.
Muéstrame el plan y espera mi aprobación antes de crear archivos.
```

## 4. Diagrama

```
grabas la pantalla ──► la IA ve el video con sonido ──► «vi esto en el segundo X» ──► revisas
                                                       │
                                ¿va a hacer cambios? ──┤
                                                       ▼
                  generador: resultado + qué no tocar + cuándo parar ──► la IA trabaja en la copia ──► SE DETIENE ──► revisas
```

## 5. Pruebas

`node kit/teste.js` verifica la solicitud completa, la falta de una parte, todos los campos vacíos, la parte 3 sin punto de parada, la solicitud con video y el reconocimiento de las señales de parada.

## 6. Programación

El kit se usa cada vez que surge un problema, sin necesidad de programar su ejecución. Si dejas que la IA trabaje por su cuenta (por ejemplo, en el modo persistente de Codex), envíale también la solicitud con límites y revisa el resultado al final.