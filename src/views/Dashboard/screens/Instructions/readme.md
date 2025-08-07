🧠 Visión General del Asistente de Automatización de Flujos
El sistema permitirá a los usuarios crear flujos conversacionales mediante una interfaz drag & drop de bloques, cada uno representando una pregunta, una respuesta, o una operación lógica. Estos bloques se pueden unir para simular decisiones y condiciones como "si esto, entonces aquello", permitiendo desarrollar bots o procesos inteligentes de automatización.

🎯 Objetivo
Construir un sistema visual e interactivo donde el usuario:

- Pueda buscar y seleccionar operaciones por categoría.
- Arrastrar operaciones desde un panel lateral al área de trabajo.
- Conectar estas operaciones formando flujos lógicos que el sistema pueda interpretar y ejecutar.
- Use operadores existentes para comparar, verificar o transformar datos (texto, números, fechas, booleanos, etc).

📁 Estructura de Componentes

MenuLeft.jsx – Panel Lateral

Funciones:

🔍 Buscador: Input para filtrar categorías/operaciones por nombre.

📂 Categorías Expandibles:

Texto, Números, Booleanos, Fechas, Listas, Avanzado, etc.

📦 Cajas de Operación:

Cada caja representa una operación (como "Mayor que", "Es nulo", etc.).

Se pueden arrastrar al Panel.jsx.

UX:

Las cajas deben mostrar:

📘 Nombre del operador

🔢 Tipo soportado (number, text, etc.)

🔗 Estado (conectado / no conectado)

Panel.jsx – Lienzo de Flujo
Funciones:

Área central donde se diseñan los flujos.

Permite conectar operaciones para definir una lógica conversacional o de verificación.

Cada flujo tiene:

- Nodo de inicio (pregunta o entrada)
- Condiciones y operadores
- Salida o acción

Chat.jsx un panel izquierdo donde el usuairo va a poder crear con un prompt los arboles para poder crear este flow mejor. Va a ser un chat y el chat respondera esta logica todavia no la desarrolles pero si la ux del chat.

Tecnologías sugeridas:

🧩 Biblioteca para nodos como react-flow para facilitar drag, conexión, y nodos personalizados.

🧠 Soporte visual para mostrar errores de lógica, valores esperados, o flujos inválidos.

🧱 Operadores Disponibles (Organizados)
A continuación, se listan todos los operadores que el asistente podrá usar, divididos por categoría, tipo de datos, y descripción.

🧮 Comparación Numérica y Lógica
Operador	Descripción	Tipos Soportados
Igual a	Valor igual	text, number, date, boolean
Exactamente igual	Igual valor y tipo	text, number, boolean
Distinto de	Valor diferente	text, number, date, boolean
Mayor que	Valor mayor	number, date
Menor que	Valor menor	number, date
≥ Mayor o igual	Igual o mayor	number, date
≤ Menor o igual	Igual o menor	number, date
T - Es verdadero	Booleano true	boolean
F - Es falso	Booleano false	boolean

🔢 Rango y Listas
Operador	Descripción	Tipos
Entre	Dentro de un rango (inclusive)	number, date
Fuera de rango	No está dentro del rango	number, date
En lista	Valor dentro de una lista	text, number
No en lista	Valor no en la lista	text, number
Coincide con alguno	Al menos uno coincide	text, number
Coincide con todos	Todos deben coincidir	text, number

✍️ Texto (Tt)
Operador	Descripción	Tipos
Contiene	Contiene el texto	text
No contiene	No contiene texto	text
Empieza con	Comienza con texto	text
Termina con	Termina en texto	text
Expresión regular	Coincide con regex	text
= n	Longitud exacta	text
> n	Longitud mayor que	text
< n	Longitud menor que	text
[a…b]	Longitud entre a y b	text
A→A	Todo en mayúsculas	text
a→a	Todo en minúsculas	text

📆 Fecha y Tiempo
Operador	Descripción	Tipos
En fecha específica	Igual a una fecha	date
Antes de	Fecha anterior	date
Después de	Fecha posterior	date
Entre fechas	En un intervalo	date
Día de la semana	Lunes, Martes, etc.	date
Es hoy / ayer / mañana	Comparación relativa	date
Esta semana / mes / año	Rango relativo	date

🚫 Nulos y Existencia
Operador	Descripción	Tipos
Es nulo	No tiene valor	text, number, date, boolean
No es nulo	Tiene valor	text, number, date, boolean
Está vacío	Longitud 0	text
No está vacío	Tiene contenido	text

⚙️ Avanzados / Técnicos
Operador	Descripción	Tipos
Igual ignorando mayúsculas (A=a)	Case insensitive	text
Comparación numérica como texto	Convierte texto a número	text
Parsear fecha de texto	Convierte texto a fecha	text
Redondeo igual a (≈)	Igual después de redondear	text
Truncado igual a (⌊x⌋)	Igual sin decimales	text

🧑‍💻 Lógica de Funcionamiento del Sistema
El usuario abre el MenuLeft.jsx.

- Usa el buscador para filtrar operaciones por nombre o categoría.
- Arrastra una operación al Panel.jsx.
- Conecta nodos para definir condiciones lógicas.

Configura cada nodo con:

- Tipo de dato
- Valor de comparación
- Operador

El sistema analiza y valida las conexiones:

- Validación de tipos (no puedes comparar un date con un text)
- Validación de conexiones (al menos un nodo de entrada y salida)

🔄 Ciclo de Vida del Flujo


[Entrada del Usuario]
     ↓
[Condiciones / Comparaciones]
     ↓
[Respuestas programadas / Acciones]
     ↓
[Siguiente pregunta o fin del flujo]

🧰 Siguientes Pasos Técnicos
Diseñar componentes base:

CategoryAccordion.jsx

OperationCard.jsx

SearchInput.jsx

Integrar biblioteca de flujo (react-flow):

Personalizar nodos según tipo de operador.

Conexiones validables y visuales.

Estructurar JSON de cada flujo:

Guardar y cargar flujos en JSON.

Simulación del flujo:

Previsualizar cómo interactuaría el bot con el flujo creado.
