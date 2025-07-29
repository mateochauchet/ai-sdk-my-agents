# Performance review 2023

**Sofia Hernández**

**Performance review:** Meet  
**Fit cultural:** Alineado

● **Competimos en Equipo Para Ganar:** Alineado  
● **Creamos Valor Para el Usuario:** Alineado  
● **Damos el Maximo y me Divierto:** Alineado  
● **Ejecutamos Con Excelencia:** Alineado  
● **Emprendemos Tomando Riesgos:** Alineado  
● **Estamos en Beta Continuo:** Above

## Que hizo

Sofi arrancó el año sumándose al rediseño de la arquitectura de recomendaciones personalizadas, donde demostró una capacidad impresionante para entender sistemas complejos en poco tiempo. Comenzó trabajando en la migración de los endpoints legacy de ML hacia una nueva infraestructura basada en microservicios, colaborando muy de cerca con el equipo de Data Science para asegurar que no perdieramos performance en los algoritmos. En Q2 se metió de lleno en el proyecto de optimización de pagos internacionales, donde tuvo que lidiar con integraciones súper sensibles con providers externos como Visa y Mastercard. Para Q3 Sofi cambió completamente de contexto y se sumó al squad de Search, donde desarrolló toda la capa de caching distribuido para las consultas más frecuentes. Fue un desafío técnico importante porque había que mantener consistencia entre múltiples data centers. Por último en Q4 lideró la implementación del nuevo sistema de notificaciones push, armando desde cero la arquitectura que hoy procesa más de 10M de mensajes diarios.

## Feedback del líder

Sofi ya lleva en el equipo un año y medio desde que se sumó como Backend Developer Sr. En este último año la he visto evolucionar técnicamente de manera exponencial, pero sobre todo me ha sorprendido su capacidad para entender el big picture de cada iniciativa. Es una persona que no se queda solo en el código, sino que siempre pregunta por el impacto business y cómo su trabajo se conecta con la experiencia del usuario final.

Ha demostrado ser súper resiliente cuando las cosas se ponen complicadas. El tema de pagos internacionales fue un quilombo importante porque teníamos regulaciones cambiando cada semana, y Sofi nunca perdió la calma. Siempre con buena energía para resolver los bloqueos que iban apareciendo. Se lo ve con muchas ganas de seguir creciendo y no tiene problema en salir de su zona de confort cuando el proyecto lo requiere.

Sofi aporta mucho al clima del equipo. Tiene una manera muy particular de hacer las retrospectivas más dinámicas y siempre propone experimentos técnicos que terminan siendo súper valiosos para el learning del squad. Su actitud proactiva y su capacidad para asumir responsabilidades complejas creo que no han pasado desapercibidas para nadie en el equipo.

### ¿Qué aspectos destacas de su desempeño?

● Sofi siempre se destacó por su responsabilidad y compromiso para cumplir con sus asignaciones y objetivos. Durante todo el tema de pagos internacionales nunca perdió el foco, incluso cuando teníamos pressure desde todas las áreas.

● Demuestra un perfil muy proactivo y eficaz para resolver problemas técnicos complejos. En el proyecto de caching distribuido propuso una solución con Redis Cluster que terminó siendo mucho más elegante que lo que habíamos pensado inicialmente.

● Sofi sabe entablar muy buenas relaciones no solo con el equipo técnico sino también con Product y con los stakeholders de negocio. Tiene una habilidad especial para explicar conceptos técnicos de manera simple.

● Es súper flexible a la hora de tomar tareas. Pasó de trabajar con algoritmos de ML a integraciones financieras sin problema, siempre con buena predisposición para aprender lo que necesite.

● Sofi sabe levantar la mano a tiempo cuando necesita ayuda o cuando ve algún risk en el proyecto. Lo hizo durante la implementación de notificaciones cuando detectó que podíamos tener problemas de scalability si no rediseñábamos la cola de mensajes.

### ¿En cuáles consideras que no alcanzó el impacto esperado?

● Creo que Sofi tiene todo el potencial para comenzar a liderar iniciativas técnicas de manera más protagónica. Ha demostrado muy buen criterio técnico y podríamos empezar a darle ownership de proyectos end-to-end.

● En 2024 te animamos a poder empezar a opinar y challenger más las decisiones de arquitectura que se toman a nivel squad y tribe. Tu perspectiva técnica es muy valiosa y creo que el equipo se beneficiaría de escuchar más tus ideas.

● Buscaremos reforzar tu participación en las ceremonias de planning y refinement. A veces se nota que estás más enfocada en el desarrollo y podrías aportar mucho más valor en la etapa de definición de requerimientos.

## Principios culturales:

● Este año Sofi se destacó especialmente en estar en beta continuo. Ha demostrado una mentalidad súper abierta para experimentar con nuevas tecnologías y approaches. La vi adoptar Kotlin para los microservicios nuevos sin dudarlo, y también fue la primera en proponer usar gRPC para mejorar la comunicación entre servicios.

● Sofi demuestra que compite en equipo para ganar. Durante el proyecto de Search, cuando el equipo de Frontend tuvo problemas con los tiempos de respuesta de las APIs, se quedó trabajando fuera de horario para optimizar las queries y no impactar el timeline general.

● Ejecuta con excelencia al buscar siempre la solución más robusta y mantenible para cada problema. Su código tiene muy buena cobertura de tests y siempre piensa en la operabilidad de lo que desarrolla.

## Feedback de tus tus compañeros (360)

### Aspectos que destacas:

● Sofi tiene una capacidad técnica impresionante. En el proyecto de recomendaciones logró entender la lógica de ML en tiempo record y hacer optimizaciones que mejoraron la performance en un 30%.

● La verdad que trabajar con Sofia es súper fluido. Siempre está disponible para pair programming cuando hay algo complejo, y tiene una manera muy clara de explicar su approach técnico.

● Destaco mucho su criterio para elegir las tecnologías más apropiadas para cada problema. En notificaciones propuso usar Apache Kafka y fue la decision correcta, nos evitó muchos dolores de cabeza con el volumen que manejamos.

● Sofia es muy metódica con la documentación y el testing. Todos los servicios que desarrolló tienen documentación clara y tests que realmente agregan valor.

● Se nota que tiene muchas ganas de crecer técnicamente. Siempre está preguntando sobre best practices y pidiendo feedback sobre su código.

● Sofi aporta mucho en las discusiones técnicas. Tiene una visión muy equilibrada entre performance, mantenibilidad y time-to-market.

● Durante el tema de pagos internacionales, Sofi fue clave para mantener la calidad del código bajo pressure. Nunca sacrificó testing ni documentation por cumplir con deadlines ajustados.

### Aspectos en los que aún debe seguir trabajando:

● Creo que Sofia podría ser más vocal en las reuniones de arquitectura. Tiene muy buenos insights técnicos pero a veces se queda callada cuando podría aportar mucho value.

● Le recomendaría que empiece a pensar más en monitoring y observability desde el diseño inicial. A veces desarrolla features súper xrobustas pero luego tenemos que agregar metrics como afterthought.

● Sofi podría mejorar en la estimación de tareas complejas. Tiende a ser un poco optimista con los timelines, especialmente cuando hay integraciones con sistemas externos involucradas.

● Sería bueno que Sofia se involucre más en las decisiones de producto. Tiene muy buen criterio técnico y podría ayudar mucho en las discusiones de trade-offs entre features y technical debt.

● Le falta un poco más de confianza para proponer changes grandes de arquitectura. Tiene las skills técnicas pero podría ser más proactiva para challenger el status quo cuando ve oportunidades de mejora.

## Conclusión

Sofi, ha sido un año súper positivo verte crecer técnicamente y también como team player. Creo que estás en un momento ideal para dar el próximo step hacia más ownership y liderazgo técnico. Tu capacidad para aprender y adaptarte a contextos nuevos es impresionante, y no tenemos duda que el 2024 va a ser un gran año para seguir desarrollándote. A seguir con esa energía y esas ganas de experimentar!