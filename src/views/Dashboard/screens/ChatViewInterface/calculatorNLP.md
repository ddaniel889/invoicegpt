En nuestro sistema tenemos un chat, automatizaciones y tablas

Los chats tienen agente que pueds generar respuestas rapidas, tonos y añadir capacidades

Estas capacidad son plugis que ahora habra por defecto pero la idea es que se puedan generar

Esta generacion sera automatica

Para ello se pueden crear tanto variables, como workflows diferentes configuraciones para que funcione bien

El objetivo sera crear datos sinteticos en tablas, que el chat genere un plugin y se pueda nutrir de workflows

Hasta ahora era un poco parecido y se utilizaba una tecnologia especifica

Asi que ahora voy a cambiar el core para demostrar que se puede hacer algo escalable que cumpla con la perfeccion del sistema
-----------------------

El objetivo es generar tantos plugins,dando la herramienta de generación de bots por así decirlos programados. Para ello podriamos usaro respuestas programadas. Pero habría que darle un significado de como se va a generar estos plugins.

Querremos que la comunidad genere plugins asi que necesitamos un puzzle para que pueda generar conversaciones en el chat de forma que pueda crear soluciones que implique cualqueir automatizaciom, tabla o agente.

Que es un plugin un conjunto de acciones que se van a guardar creando las acciones necesarias para crear los flujos que hay y los que habrá


---

Todos los flujos empiezan con una solicitud

Esto genera una indexación entre capas que ahora definiremos ese enjambre

Esta indexizacion nos dará el plugin que más se parezca


Este plugin estará ejecutandose en la nube entonces lo que tiene que obtener es el frontend y backend.

El backend guardara (tablas/variables), (conversaciones), (flujos de datos) y enviara la información

El frontend se carga como el Meet y tiene las funciones del chat general y algunas funciones que se ejcutan en backend como clicks rapidos que procesan acciones (controlladores), los eventos son mensajes o entradas de datos que ocurren y siguen en el mismo flujo, hasta que no se diga exit y salga del plugin.


El agente tiene una personalidad, dentro de esa personalidad hay restricciones


Como se generara este plugin, de forma externa? una autoauda o tendra algun sistema?