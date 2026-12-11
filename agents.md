# Web de recursos de estudio para ESO y Bachillerato

En esta carpeta vamos a desarrollar un sitio web que recopile materiales de repaso y estudio de diferentes materias de la ESO y Bachillerato. La web se subirá a un repositorio GitHub y se publicará mediante GitHub Pages y su motor Jekyll.

## Estructura de materias

Se debe poder configurar de forma sencilla (mediante un fichero JSON, por ejemplo), qué materias aparecerán en la página de inicio de la web. Por ejemplo, Matemáticas, Lengua Castellana, Inglés, Geografía e Historia... Cada una aparecerá con un color de fondo identificativo en el menú, y al abrir la sección correspondiente, sus páginas (por ejemplo, las de Matemáticas) también compartirán ese color identificativo en alguna parte (encabezado, pie...).

Al hacer clic en alguna de las materias, en un panel lateral izquierdo aparecerá un índice de contenidos (también configurable para cada materia en un fichero JSON), que permita subsecciones. Por ejemplo, en el caso de Geografía e Historia podríamos tener algo como:

- Historia Antigua
    - Mesopotamia
    - Egipto
    - Grecia
    - Roma
- Baja Edad Media
    - La invasión musulmana
    ...

De modo que, al hacer clic en una subsección, se desplegarán los apartados concretos que tenga. Puede haber elementos de primer nivel que no sean subsecciones, sino directamente páginas.

El fichero JSON que definirá el árbol de contenidos de cada materia contendrá, entre otras cosas, el texto que aparecerá en el menú y la URL de la página que se abrirá, de modo que se pueda pedir más adelante a Antigravity "crea la página XXXXX.html" con este contenido, para irlo rellenando.

Cada página (por ejemplo, *Mesopotamia* en el caso anterior) tendrá una serie de contenidos, y se podrá enlazar desde ellos con alguna página adicional de ejercicios de repaso, según se defina al crear cada página.

## Elementos compartidos

Toda la web será gestionada por el motor Jekyll de GitHub Pages. Se debe compartir un encabezado y pie comunes (usando colores distintos para cada materia, como se ha comentado), y pudiendo extraer en ficheros compartidos los elementos que sean globales a la web.

## Estructura inicial de materias

Para empezar, la web (y el fichero JSON de configuración correspondiente) permitirá añadir contenidos para estas materias:

- Matemáticas
- Física y Química
- Geografía e Historia
- Lengua Castellana
- Llengua Valenciana
- Inglés

Dentro de la página de inicio de cada materia crea un menú lateral de prueba (configurable mediante fichero JSON), con alguna subsección, y haz que las páginas apunten de momento a "index.html".

## Publicidad

En un futuro, se quiere incluir publicidad (no muy invasiva) a través de Google AdSense. Se debería habilitar algún lugar (banner inferior o lateral) donde ubicarla.