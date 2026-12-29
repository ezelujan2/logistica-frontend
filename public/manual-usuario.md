## 1. Cómo usar este manual

Este manual explica, paso a paso, cómo hacer cada tarea del día a día en el sistema: cargar un viaje, armar un reporte, facturar, cobrar, liquidar a un chofer y consultar información. Cada sección es independiente: andá directo a la tarea que necesitás.

Los nombres entre comillas ("Nuevo Servicio", "Generar Reporte") son los textos exactos de los botones y opciones en pantalla.

### Ayuda en cada pantalla

En la barra de arriba, el botón con el signo de pregunta (?) abre al costado la parte de este manual que explica la pantalla en la que estás. Arriba del panel hay un buscador para encontrar cualquier otro tema del manual. Lo tienen todos los usuarios.

También podés preguntarle al asistente cómo se hace algo ("¿cómo corrijo el número de una factura?"): busca la respuesta en este manual y te da los pasos según tu rol.

El manual describe el sistema con las mejoras de octubre de 2026 (asistente de IA nuevo, historial de estados, selector de período y nuevas validaciones). Si alguna pantalla todavía no coincide, esa mejora aún no se instaló.

### Descargar el manual

En "Novedades y ayuda", pestaña "Manual de usuario", el botón "Descargar PDF" (debajo del buscador) abre la impresión del manual completo. Elegí "Guardar como PDF" como impresora y queda un archivo con la versión en el nombre, para leerlo sin conexión o pasárselo a alguien.

### Qué ve cada usuario

Lo que aparece en el menú depende de tu rol. Si no ves una opción que figura en este manual, tu usuario no tiene permiso para usarla.

| Tarea | ADMIN | DIRECTOR | ADMIN\_OPERATIVO |
| --- | --- | --- | --- |
| Servicios, reportes, facturación, cobros | Sí | Sí | Sí |
| Gastos, clientes, choferes, autos, adelantos, liquidaciones, vencimientos | Sí | Sí | Sí |
| Asistente de IA | Sí | Sí | Sí, sin análisis financiero |
| Cambiar tarifas | Sí | Sí | No |
| Estadísticas y encuestas | Sí | Sí | No |
| Noticias y costos | Sí | Sí | No |
| Administrar usuarios | Sí | Sí | No |
| Corregir el estado de un servicio o reporte salteando pasos | Sí | No | No |
| Ver el historial de servicios y reportes | Sí | No | No |
| Ayuda de cada pantalla (botón ?) | Sí | Sí | Sí |
| Novedades y ayuda (con este manual) | Sí | Sí | No |
| Estado del sistema | Sí | No | No |

## 2. Ingresar al sistema

Se entra con el correo y la contraseña que te dio el administrador. La sesión dura 24 horas.

1. Entrá a la dirección del sistema y abrí la página de ingreso.
2. Escribí tu correo en "Dirección de correo electrónico" y tu contraseña en "Contraseña". El ícono del ojo muestra lo que escribiste.
3. Tocá "Iniciar sesión" o apretá Enter.

El navegador o el celular ofrecen guardar la contraseña la primera vez; las siguientes la completan solos.

### Si la sesión vence

Pasadas 24 horas, la próxima acción te pide la contraseña de nuevo en una ventana. Al ingresarla, el sistema completa lo que estabas haciendo: no perdés lo cargado.

### Si te equivocás de contraseña

- Después de 5 intentos fallidos hay que **esperar 15 minutos** para volver a probar. La cuenta no se bloquea y no se corta ninguna sesión abierta: la espera es sólo para esa conexión, así que nadie te puede dejar afuera probando contraseñas con tu correo desde otro lado.
- Si no te acordás la contraseña, pedile al administrador que te ponga una nueva.
- Desde una misma conexión se aceptan hasta 30 intentos cada 15 minutos, sumando todas las cuentas; pasado ese límite hay que esperar.

### Mensajes que podés ver

| Mensaje | Qué hacer |
| --- | --- |
| Credenciales inválidas | Revisá correo y contraseña (mayúsculas incluidas) |
| Demasiados intentos fallidos | Esperá 15 minutos y volvé a intentar |
| Tu cuenta está bloqueada | Un administrador te bloqueó: pedile que te habilite |
| No se puede conectar al servidor | Revisá tu conexión a internet; si sigue, avisá al administrador |

## 3. El menú y la pantalla de inicio

La pantalla de inicio muestra de un vistazo qué hay que hacer hoy; el menú de la izquierda lleva a cada sección.

### Pantalla de inicio

| Indicador o bloque | Qué muestra |
| --- | --- |
| Viajes Hoy | Servicios programados para hoy |
| Pendientes Acción | Servicios que esperan un paso del equipo |
| A Facturar / Falta Pago | Cantidad de servicios en esos estados |
| Estancados | Servicios demorados más de lo normal para ese cliente, sin facturar o sin cobrar |
| Por Cobrar Vencido | Lo facturado que ya pasó el plazo de pago del cliente |
| Próximos Servicios (7 días) | Agenda de la semana |
| Mis Pendientes | Tareas de los servicios que tenés que hacer |
| Servicios Estancados | Cada servicio demorado con su número, fecha, cliente, trayecto, reporte y cuántos días lleva. La flecha de la izquierda despliega el resto: chofer, auto, orden de compra, factura, total, detalles y notas. La lupa abre el servicio |
| Registro de Auditoría | Sólo ADMIN: quién cambió qué y los datos antes y después. Muestra la última semana; arriba se filtra por fechas, usuario ("Sistema" = lo automático), módulo, acción y número de registro (por ejemplo, el número de un servicio). Si hay más de 1.000 registros, avisa para acotar los filtros. Los cambios sobre varias filas a la vez (por ejemplo, tareas borradas de un servicio) dicen cuántas fueron, de qué servicio y cuáles |

### Menú

| Opción | Para qué sirve |
| --- | --- |
| Inicio | Pantalla de inicio |
| Servicios › Creados, Pendientes, Env. Detalles, A Facturar, Pendiente Pago, Pagados, Cancelados | Lista de servicios filtrada por estado, cada una con lo que hay que hacer en ese paso |
| Servicios › General | Todos los servicios y el calendario |
| Facturas | Todas las facturas y notas; emitir, descargar y corregir |
| Gastos | Gastos de la empresa, de autos y de choferes |
| Clientes | Datos y tarifas de cada cliente |
| Choferes › Listado/Config, Adelantos, Liquidaciones | Datos de choferes, dinero adelantado y pagos |
| Autos | Vehículos |
| Agenda | Talleres, services, días en que un chofer no puede y eventos |
| Vencimientos | Seguros, VTV, carnets y otros documentos |
| Estadísticas | Indicadores (ADMIN y DIRECTOR) |
| Encuestas | Respuestas de satisfacción de clientes (ADMIN y DIRECTOR) |
| Usuarios | Alta y bloqueo de usuarios (ADMIN y DIRECTOR) |
| Inteligencia Artificial › Asistente | Chat con el asistente |
| Inteligencia Artificial › Preguntas sin resolver | Lo que el asistente no supo responder (ADMIN y DIRECTOR) |
| Noticias y costos | Combustible en Rosario, inflación, tu tarifa por km y noticias de transporte (ADMIN y DIRECTOR) |
| Novedades y ayuda | Qué trae cada versión del sistema y este manual (ADMIN y DIRECTOR) |
| Estado del sistema | Salud del sistema, servidor, errores y uso (sólo ADMIN) |

## 4. Cargar un servicio

Un servicio se carga desde cualquier lista de Servicios con "Nuevo Servicio". El sistema calcula solo el importe al cliente y el pago al chofer con la tarifa elegida.

### Paso a paso

1. Andá a Servicios › General (o cualquier lista de servicios) y tocá "Nuevo Servicio".
2. Completá "Fecha Inicio" y "Fecha Fin".
3. Elegí el "Tipo de Servicio" y el "Tipo de Facturación": factura A, monotributo o sin factura.
4. En "Tarifa a Aplicar" elegí la tarifa: carga los precios por km y por hora del cliente y del chofer. Podés ajustarlos a mano en "Precios Cliente" y "Precios Chofer".
5. Elegí el cliente en "Clientes", el chofer en "Chofer" (si van dos, sección "Dos choferes") y el auto en "Autos". Si el auto o el chofer no están disponibles en ese horario (taller, un día que el chofer no puede, un documento vencido), aparece un aviso amarillo debajo; podés guardar igual (sección 13).
6. Completá "Origen" y "Destino". Si el cliente pidió un tipo de auto, indicalo en "Tipo de Vehículo (para Voucher)".
7. Cargá "KM Recorridos", "KM Extra (Cliente)" y "Horas de Espera". Si a partir de la sexta hora de espera se cobra doble, marcá "¿Recargo 5+ Hs? (Vale doble)".
8. Revisá el IVA en "% de IVA a aplicar": los servicios nuevos arrancan en 10,5%; cambialo a 21% si corresponde. Marcá "¿Es IVA Exento?" si el servicio no lleva IVA. Si hay descuento, cargalo en "Descuento (%)".
9. Agregá "Detalles Adicionales" y, si querés que el cliente las vea en el reporte, notas en "Comentarios (Visibles en el Reporte PDF)".
10. Tocá "Guardar".

Los importes y precios se escriben como acá: punto para los miles y coma para los decimales ($ 1.234,56). El punto del teclado numérico escribe la coma solo.

### Tipos de servicio

| Tipo | Cuándo se usa |
| --- | --- |
| Servicio | Viaje con un auto de LECMA (propio o de terceros) para un cliente de LECMA. |
| Conducción | El chofer maneja el auto del cliente o uno que el cliente propone. |
| Mediavuelta | Viaje para un cliente de un colega, que nos pasa la media vuelta porque combina con un viaje nuestro. |
| Mensajería | Envío de un paquete. |
| Flete | Traslado de carga o mercadería. Se cobra por km y horas, igual que un servicio. |
| Otro | Casos especiales que no entran en los anteriores. |

El resumen del formulario muestra el neto, el IVA y el total al cliente, y el monto para el chofer, mientras cargás.

### Servicios tipo "Otro"

Para trabajos con precio cerrado, elegí el tipo "Otro": en lugar de km y horas se cargan "Monto Final Acordado (Cliente)" y "Monto Final (Chofer)", que son montos fijos.

### Servicios en dólares

En "Moneda" elegí "Dólares (USD)". En lugar de la tarifa aparecen dos montos cerrados: "Paga el cliente" y "Cobra el chofer". Los km se pueden cargar, pero no cambian el precio.

En "Al chofer le pago en" elegí "Dólares" o "Pesos". Si cambiás la moneda, el monto se borra y hay que cargarlo de nuevo: el sistema no convierte. Con dos choferes, los dos cobran en la misma moneda. Cuando el servicio ya está en una liquidación, no se puede cambiar.

- No se facturan: al armar el reporte, el servicio pasa a Pendiente Pago. Pueden ir en el mismo reporte que los de pesos sin factura, con un total para cada moneda (sección 6).
- No suman en Estadísticas. Se ven aparte, en la línea "En dólares" (sección 14). Lo que se le paga en pesos al chofer también va ahí y no se resta de la ganancia en pesos.
- Los gastos a reembolsar por el cliente pueden ser en pesos o en dólares: elegí "$" o "USD" al lado del monto. En el reporte salen aparte, con un total para cada moneda.
- Los gastos extra, incluidos los que pagó el chofer, son siempre en pesos.
- Si el cliente paga en pesos, cargá el servicio en pesos.
- La moneda no se puede cambiar cuando el servicio ya está en un reporte, una liquidación o una factura, o si el viaje lo pagan varios clientes.

### Dos choferes

Tocá "+ Segundo chofer", al lado de Chofer, y elegilo. En "Cobra el segundo chofer" poné su monto; si lo dejás vacío, cobra lo mismo que el primero. El servicio aparece en lo pendiente de los dos y cada uno lo cobra en su propia liquidación. Un chofer que ya está en una liquidación no se puede cambiar hasta sacarlo de ahí.

### Varios clientes en el mismo viaje

Cargá el viaje una sola vez, con el cliente principal, y tocá "+ Otro cliente", al lado de Clientes. Con "Agregar otro cliente" sumás los que hagan falta. Elegí cada cliente y cómo paga:

- **Porcentaje:** el precio del viaje se reparte. Con 40%, ese cliente paga el 40% y el principal el 60%. "Partes iguales" lo divide entre todos.
- **Monto:** ese cliente paga ese monto y el principal paga el resto. En un viaje de $900.000 donde uno paga $150.000 y otro $600.000, al principal le quedan $150.000. Los montos van sin IVA.

El precio que cargás es siempre el del viaje entero. Abajo se ve el total y cuánto paga cada uno. Al principal le tiene que quedar una parte: si los otros pagan todo o más, no se puede guardar. Al guardar se crea un servicio para cada cliente, con su total, su reporte y su factura. En la tabla, la columna Tipo muestra "Viaje #" con el número del principal; si lo tocás, se abre. La fecha, el recorrido, el detalle, el tipo de servicio, el tipo de vehículo, los km, el chofer y el auto se cargan en el servicio principal; lo que cambies ahí vale para todos. Los comentarios que salen en el reporte son de cada cliente: se escriben en el servicio de cada uno. En el calendario se ve un solo viaje, con todos los clientes.

- **Estados:** cuando el principal pasa de Creado a Pendiente, pasan todos. Desde Pendiente, cada uno avanza por su lado, porque se cobran por separado.
- **Cancelar:** si cancelás el principal, se cancelan los que estén en Creado o Pendiente; si lo reactivás, vuelven. Los que ya avanzaron no cambian: revisalos a mano. Cancelar el de un solo cliente no cambia lo que pagan los demás.
- **Precio:** si está repartido por porcentaje, se cambia en el principal y se recalculan todos. Si uno ya está facturado o pagado, no se puede cambiar. Si los otros pagan un monto, cambia sólo lo que paga el principal; y si cambiás el monto de uno, la diferencia la paga el principal.
- **Sacar a un cliente:** borrá su servicio. Su parte vuelve al principal.

### Estado inicial

Si falta algún dato obligatorio (cliente, fechas, origen, destino, chofer, auto o un total mayor que cero), el servicio queda en Creado. Al completarlo pasa solo a Pendiente.

### Opciones al guardar

- **Crear Vuelta:** genera automáticamente el viaje de regreso, con origen y destino invertidos.
- **Programación Masiva (Días Múltiples):** crea copias del mismo viaje en las fechas que agregues con "Agregar". Podés repetir un día para crear varios servicios iguales.

### Dentro del servicio

- **"Agregar Gasto":** gastos del viaje (combustible, peajes, estacionamiento…). Ver sección 9.
- **"Agregar Reembolso":** gastos que se le recobran al cliente, con foto o PDF en "Evidencias (Opcional)".
- **"Agregar Pendiente":** tareas para recordar (por ejemplo, confirmar el horario con el pasajero). Con "Avisar día antes / mismo día" el sistema envía un recordatorio por correo.
- **"Generar Encuesta":** crea el enlace de la encuesta de satisfacción del servicio (sección 16).
- **"Historial"** (sólo ADMIN): la historia completa del servicio. También sirve al abrirlo desde el calendario.
- **Servicio facturado:** no se pueden cambiar sus importes (km, horas, precios del cliente, descuento, IVA), el cliente ni el tipo de facturación; el formulario los muestra trabados. Lo del chofer, los horarios y las notas sí. Si hay que corregirlo, se anula la factura con una nota de crédito.
- **Servicio ya pagado al chofer** (su liquidación está pagada): se puede editar, por ejemplo la tarifa del cliente, pero lo que se le pagó al chofer queda como estaba, y sus gastos no se pueden cambiar ni quitar.
- **IVA:** el servicio se ve como se guardó. Si después cambió la condición frente al IVA del cliente, aparece un aviso naranja con el botón "Aplicar la condición actual del cliente"; el total no cambia, sólo si el IVA va aparte o incluido. Los servicios de antes de octubre de 2026 quedan como se cobraron.

## 5. Trabajar con la lista de servicios

Cada opción de Servicios muestra los servicios de un estado. Lo habitual es trabajar en orden: lo que está en Pendientes se avanza, lo que está en Env. Detalles se agrupa en reportes, lo de A Facturar se factura y lo de Pendiente Pago se cobra.

### Buscar y filtrar

- **"Buscar..."** busca en todas las columnas a la vez.
- Cada columna (fecha, trayecto, cliente, chofer…) tiene su propio filtro en el ícono del embudo.
- **Filtrar por fecha:** en el embudo de Inicio se abre un calendario. Tocá un día para ver sólo ese día, o dos días para ver el rango entre ambos (los dos incluidos), y después "Aplicar". Si el rango empieza antes del período cargado, el período se amplía solo.
- **Ordenar:** tocá el título de una columna (Inicio, Trayecto, Clientes…); otro toque invierte el orden. En la vista Agrupado se ordenan los reportes según sus servicios: por Inicio, queda primero el reporte con el servicio más nuevo (o el más viejo).
- **"Limpiar Filtros"** se pone de color cuando hay filtros activos; tocalo para sacarlos todos.
- En General, Pagados y Cancelados, el selector de período elige qué servicios traer: últimos 3 meses (lo que se ve al entrar), 6 meses, último año o todo. Si buscás un servicio viejo y no aparece, elegí "Todo".
- **Agrupado / Desagrupado** muestra los servicios juntos bajo su reporte o como lista simple.
- El **calendario** (ícono de calendario arriba) muestra los servicios por día.

### El calendario

Muestra los servicios de cada día. Se puede ver por mes o por semana: se cambia con los botones de arriba a la derecha. El color de cada servicio indica en qué estado está:

| Color | Estado |
| --- | --- |
| Gris | Creado |
| Amarillo | Pendiente |
| Azul | Pendiente de enviar detalles |
| Violeta | Pendiente de facturar |
| Rojo | Pendiente de pago |
| Verde | Pagado |
| Punto naranja | El servicio tiene algún pendiente |
| Borde punteado | Algo de la Agenda: un auto en taller, un chofer que no puede o un evento (sección 13) |

### Botones de cada servicio

| Botón | Qué hace |
| --- | --- |
| Flecha verde | Avanza el servicio al paso siguiente. El texto de ayuda dice a qué estado pasa |
| Lápiz | Abre el servicio para ver o editar todos sus datos |
| Reloj | Sólo ADMIN. Muestra la historia completa del servicio: el alta, cada dato que cambió (con su valor anterior y el nuevo), cambios de chofer, gastos y estados, con fecha y usuario |
| PDF azul | Abre el reporte al que pertenece el servicio |
| Recibo | Abre Facturas con todas las facturas y notas de ese reporte, también las anuladas |
| Tacho rojo | Borra el servicio (pide confirmación). No se puede borrar uno facturado ni uno que esté en una liquidación |

La flecha no aparece en Env. Detalles ni en A Facturar: esos pasos se hacen armando el reporte y facturando (secciones 6 y 7).

### En la vista agrupada

Cada reporte tiene una cabecera con su código, su estado, un lápiz para editar los comentarios del reporte y, para ADMIN, un reloj con el historial del reporte y de todos sus servicios. Según el estado del reporte aparece:

- **"Pendiente Pago"**, para pasar todo el reporte a pendiente de pago.
- **"Pagado"**, para registrar el cobro del reporte completo (sección 8).

### Selección múltiple

Con las casillas de la izquierda podés marcar varios servicios. Aparecen las acciones para la selección: "Generar Voucher", "Generar Encuesta" y, según la lista, "Ver Resumen" o "Facturar".

### Si un cambio de estado no te deja

El sistema sólo permite avanzar un paso por vez. Si un servicio quedó en un estado equivocado, pedile a un ADMIN que lo corrija: es el único rol que puede saltear pasos o volver atrás. El mensaje de error explica cuál es el paso que corresponde.

## 6. Enviar detalles y armar un reporte

Un reporte junta los servicios de un cliente en un PDF para enviarle el detalle y después facturarlo. Se arma desde Servicios › Env. Detalles.

1. Andá a Servicios › Env. Detalles.
2. Marcá con las casillas los servicios del mismo cliente que van en el reporte.
3. Tocá "Ver Resumen": muestra la lista elegida con el subtotal, el IVA y el total.
4. Si querés, escribí comentarios para el cliente; salen en el PDF.
5. Tocá "Generar Reporte". El reporte recibe su código (por ejemplo REP-0042) y se genera el PDF.
6. Abrí el PDF con el ícono azul de cualquiera de sus servicios y enviáselo al cliente.

Después de armarlo, los servicios a facturar pasan a A Facturar y los que van sin factura a Pendiente Pago.

### El sistema no deja armar el reporte si…

- Hay servicios de distintos clientes.
- Hay servicios en dólares junto con otros que se facturan: los que llevan factura van en un reporte aparte. Los de pesos sin factura sí pueden ir con los de dólares, y el reporte muestra un total para cada moneda.
- Algún servicio ya está en otro reporte.
- Algún servicio está pagado, cancelado o todavía en Creado.

El mensaje indica qué servicio es el problema. Si mezclás servicios a facturar con otros sin factura, el sistema pide que confirmes, porque suele ser un error de selección.

### Corregir un reporte

- Los comentarios y la orden de compra del reporte se editan con el lápiz de su cabecera en la vista agrupada; el PDF se vuelve a generar.
- Si editás un servicio del reporte, el PDF se actualiza solo.

## 7. Facturar

La factura se emite en ARCA desde el sistema: ARCA da el número y el código de autorización (CAE), y el sistema arma el PDF con el código QR. También se puede registrar una factura que se hizo a mano en la página de ARCA.

### Pantalla Facturas

En el menú, "Facturas" muestra todas las facturas y notas: las emitidas desde el sistema, las registradas a mano y las históricas (a título personal, de antes de octubre de 2026).

- Filtros: buscar por número, CAE, orden de compra o código de reporte; cliente; período; estado (emitida sin cobrar, pagada, anulada); facturas o notas; de LECMA o históricas. Por cliente o por reporte aparecen también las anuladas y sus notas. "Limpiar filtros" vuelve a mostrar todo.
- Arriba se ve cuántos comprobantes hay y el total facturado del filtro.
- La flecha de cada fila despliega sus reportes con sus servicios. El código del reporte abre su PDF. Al lado de cada reporte, el lápiz cambia su orden de compra; en los clientes con "Pide orden de compra", el "+" la agrega si no tiene: sirve para buscar y cruzar pagos, y no modifica el PDF del reporte ni la factura de ARCA. Una factura figura "Pagada" cuando todos sus servicios están cobrados.
- Las facturas anuladas muestran con qué nota se anularon y qué servicios tenían.
- Botones de cada fila: descargar el PDF (las emitidas desde el sistema y las registradas a mano con el PDF adjunto), "Marcar pagada" (sección 8) y hacer una nota de crédito o débito (sólo las emitidas desde el sistema).
- "Nueva factura" abre el mismo cuadro que "Facturar" en Servicios › A Facturar.

### Antes de facturar: los datos del cliente

En Clientes, cada cliente al que se le factura necesita:

- **CUIT** válido. Con el botón "Buscar en ARCA" se traen la razón social, el domicilio y la condición frente al IVA; revisalos y guardá.
- **Razón social**: es el nombre que sale en la factura. Si está vacía, sale el nombre del cliente.
- **Domicilio**: obligatorio para emitir en ARCA.
- **Condición frente al IVA**: define la letra de la factura (ver más abajo).
- **Pide orden de compra**: si está marcado, cada reporte necesita su OC para facturar.
- **Empresa del registro de FCE**: para las grandes empresas del listado de ARCA (como Sidersa).

### Qué factura corresponde

| Condición del cliente | Comprobante |
| --- | --- |
| Responsable Inscripto o Monotributo | Factura A |
| Responsable Inscripto marcado como "Empresa del registro de FCE", cuando el total llega al monto mínimo de ARCA | Factura de Crédito Electrónica A (FCE) |
| Exento o Consumidor Final | Factura B: mismo precio, con el IVA incluido sin discriminar (en el reporte también) |

El sistema no deja emitir una letra que no corresponda y explica por qué. Los servicios marcados "Sin factura" no se facturan.

### Emitir una factura en ARCA

1. Tocá "Nueva factura" en Facturas, o "Facturar" en Servicios › A Facturar.
2. En "Cliente" elegí el cliente. Aparecen sus reportes listos para facturar, con código, cantidad de viajes, neto (sin IVA) y total. Debajo de la tabla se ven el neto, el IVA de cada alícuota y el total de lo marcado, tal como van a salir en la factura. Si en A Facturar seleccionaste servicios de un solo cliente, ya viene elegido. Si le falta el domicilio, aparece un recuadro para completarlo ahí (o traerlo de ARCA con el CUIT); al guardarlo queda en su ficha.
3. Dejá elegido "Emitir en ARCA" y completá:
   - "Comprobante": Factura A, Factura B o "FCE A (Factura de Crédito Electrónica)". Al marcar los reportes se elige solo según el cliente y el total: Factura B para exentos y consumidores finales, FCE A para las empresas del registro de FCE cuando el total llega al mínimo, y Factura A en el resto. Se puede cambiar a mano, pero si no corresponde el sistema no deja emitir.
   - "Fecha de emisión": hoy, salvo que haga falta otra.
   - "Actividad": la de LECMA que se informa a ARCA. Viene elegida la 492190 (transporte automotor de pasajeros); cambiala si la factura es de otra actividad, por ejemplo un flete.
   - "Vencimiento del pago": viene a 30 días (o el plazo del cliente). Se puede cambiar.
   - "Texto adicional" (opcional): se agrega a cada fila, por ejemplo "Traslados de personal octubre".
4. Marcá los reportes que incluye esa factura y, en la columna "OC del cliente", la orden de compra de cada uno si la tiene (con asterisco: obligatoria).
5. Revisá "Así salen las filas de la factura": una fila por reporte, "Honorarios por servicios según REP-… OC …".
6. Tocá "Emitir en ARCA" y confirmá.

Aparecen los reportes en "Generado" y también los que quedaron en "A Facturar". Si un reporte tiene servicios ya facturados, se factura sólo lo que falta.

La factura queda con su número (por ejemplo "FA 0002-00000015") y se descarga el PDF para mandarle al cliente. Cada fila muestra el subtotal, la alícuota de IVA y el subtotal con IVA (en la Factura B, sólo el subtotal con el IVA incluido). Los servicios pasan a Pendiente Pago. Los servicios cancelados de esos reportes no se facturan ni suman al total.

Avisos que pueden aparecer en el cuadro:

- **"En ARCA figura como …"**: la condición frente al IVA de la ficha no coincide con la de ARCA. Revisala en Clientes antes de emitir.
- **"Hay fletes con IVA al 10,5%"**: el transporte de carga suele ir al 21%. Revisá el IVA de esos servicios.
- **"Corresponde FCE A"**: el cliente es del registro de FCE y el total llega al mínimo. La FCE A ya queda elegida en "Comprobante".
- **"… pero el total no llega …: va Factura A"**: el cliente es del registro de FCE, pero esta factura no llega al mínimo, así que va Factura A común.

Si aparece "ARCA de prueba: sin validez fiscal", el sistema está conectado al entorno de prueba de ARCA: las facturas no valen.

### Descargar una factura

En Facturas, o en la lista de servicios al lado del número de factura, el botón del PDF la descarga de nuevo. Las notas y las facturas anuladas se descargan desde Facturas.

### Notas de crédito y débito

Una factura emitida en ARCA no se edita: se corrige con una nota. Sirve para cualquier factura A, B o FCE de LECMA, la hayas emitido desde el sistema o registrado a mano.

1. En Facturas (o en la lista de servicios, al lado del número de factura), tocá el botón de nota.
2. Elegí cómo:
   - "Emitir en ARCA": el sistema la emite. Si la factura se había hecho a mano en ARCA, arma la nota con el cliente y los servicios de esa factura.
   - "Ya la hice en ARCA": para registrar una nota que hiciste en "Comprobantes en línea". Cargá punto de venta, número, importe total, fecha y, si los tenés, el CAE y el PDF.
3. Elegí "Nota de crédito" o "Nota de débito".
4. Para crédito, elegí:
   - "Anular la factura": la anula entera y sus servicios vuelven a A Facturar para facturarlos de nuevo.
   - "Por un importe": cargá el importe neto, el IVA y el motivo (o, si la registrás, el importe total).
5. Tocá "Emitir en ARCA" (se descarga el PDF de la nota) o "Registrar la nota", y confirmá.

Si querés anular entera desde el sistema una factura hecha a mano y sus servicios no suman lo mismo que la factura, el sistema avisa: hacé una nota por importe, o hacela en ARCA y registrala.

### Registrar una factura hecha a mano

Si la factura se hizo en la página de ARCA ("Comprobantes en línea"), por ejemplo porque el sistema no pudo emitirla, en el cuadro de facturar elegí "Registrar una hecha a mano", completá lo siguiente y tocá "Registrar factura":

- "Comprobante", "Pto. venta" y "Número": el sistema propone el que sigue según la última cargada; revisá que coincida con el de ARCA. El punto de venta que usa el sistema para emitir no se puede cargar a mano.
- "Fecha de emisión".
- "CAE" (opcional): el código de 14 números que está al pie de la factura de ARCA.
- "PDF de la factura" (opcional): adjuntá el PDF que descargaste de ARCA (hasta 5 MB). Después se descarga desde el sistema como las demás.
- La OC de cada reporte, igual que al emitir.

### Facturas anteriores y facturas personales

Las facturas de antes de octubre de 2026 se hicieron a título personal y quedan con el número tal como se cargó (por ejemplo "F270 OC3196"). Si alguna vez hay que registrar una factura que no es de LECMA, tocá "¿Es una factura personal?" debajo de los datos del comprobante y escribí el número como texto libre. También se le puede adjuntar el PDF.

### Corregir una factura hecha a mano

1. En la lista de servicios, tocá el lápiz al lado del número de factura (sólo aparece en las registradas a mano).
2. Corregí los datos del comprobante, el CAE o el PDF adjunto.
3. En "Servicios a incluir en esta factura", dejá marcados los servicios de esa factura. Si desmarcás algunos, la factura se divide en dos: los marcados pasan a una factura nueva con los datos que cargaste y los demás quedan en la anterior, y los totales de ambas se recalculan.
4. Guardá.

### Atención

- Un servicio que ya tiene factura no se puede volver a facturar.
- Si dos personas facturan los mismos servicios al mismo tiempo, sale una sola factura: a la segunda le aparece "Estos servicios se acaban de facturar en…" y no se emite nada en ARCA. Actualizá la pantalla para verla.
- Si editás los importes de un servicio ya facturado, la factura no se actualiza: corregila con una nota de crédito o débito, o avisá al administrador si es una registrada a mano.
- Las facturas deben guardarse en las carpetas compartidas de la empresa.

## 8. Registrar cobros

Cuando el cliente paga, se marca como Pagado el reporte entero o cada servicio por separado. El reporte pasa a Pagado recién cuando todos sus servicios están pagados.

### Cobro de un reporte completo

1. Andá a Servicios › Pendiente Pago, en vista Agrupado.
2. En la cabecera del reporte cobrado, tocá "Pagado".

Todos sus servicios pasan a Pagado, salvo los cancelados.

### Cobro de una factura entera

En Facturas, tocá el botón verde "Marcar pagada" de la factura cobrada. Si se cobró otro día, poné esa fecha (si la dejás vacía, queda la de hoy) y confirmá. Todos sus servicios en Pendiente Pago pasan a Pagado y sus reportes se actualizan. Si algún servicio está en otro estado, no cambia nada y avisa cuál: revisalo primero.

### Cobro de un servicio suelto

Si el cliente pagó sólo parte de un reporte, tocá la flecha verde de cada servicio cobrado. El reporte sigue en Pendiente Pago hasta que se pague el último.

### Si el botón "Pagado" no aparece

El botón aparece sólo cuando el reporte está en Pendiente Pago. Si el reporte todavía figura como A Facturar o Generado, primero tocá "Pendiente Pago" en su cabecera o facturalo (sección 7).

### Para tener en cuenta

El sistema registra que el servicio se cobró y cuándo se marcó, pero no el medio de pago ni el monto recibido.

## 9. Gastos y reintegros

Los gastos se cargan en dos lugares: los de un viaje, dentro del servicio, y los generales (de un auto, de un chofer o de la empresa), en la pantalla Gastos. Un reintegro es un gasto que se le cobra al cliente.

### Tipos de gasto

Estos son los tipos que se pueden elegir en el campo "Tipo":

| Tipo | Qué incluye | Se asigna a |
| --- | --- | --- |
| Combustible | Carga de nafta o gasoil. | Auto (obligatorio); servicio si fue durante un viaje |
| Peaje | Peajes pagados en un traslado. | Empresa |
| Lavados | Lavado de una unidad. | Auto |
| Viáticos | Comidas y gastos del chofer durante un viaje. | Servicio si es de un viaje |
| Mantenimiento | Service, reparaciones, repuestos y cubiertas. | Auto |
| Seguros | Seguro de la unidad. | Auto |
| Strix | Abono del rastreo satelital Strix. | Auto |
| Starlink | Abono del servicio de internet Starlink. | Auto |
| Mediavuelta | Abono del servicio Mediavuelta. | Servicio |
| Patentes | Impuesto automotor de la unidad. | Auto |
| Seguro accidentes personales | Cobertura de accidentes personales de un chofer. | Chofer |
| Ingresos brutos | Impuesto provincial sobre la facturación. | Empresa |
| Contadores | Honorarios del estudio contable. | Empresa |
| Régimen de autónomos | Aportes del régimen de autónomos. | Empresa |
| Cocheras | Guarda mensual de unidades o estacionamiento en un viaje. | Auto; servicio si fue durante un viaje |
| Movilidad | Traslados del personal fuera de la flota (taxi, remis, colectivo). | Servicio |
| Mantenimiento web | Hosting, dominio y mantenimiento de la web y el sistema. | Empresa |
| IVA | Pago de IVA. Cargalo con la fecha en que lo pagaste: cuenta para el mes anterior (sección 14). | Empresa |
| Ganancias | Impuesto a las ganancias. | Empresa |
| Sueldos | Sueldos y cargas sociales. | Administrativo (el del conductor es en la creación del servicio) |
| Otros (extraordinario) | Gastos puntuales que no entran en ningún otro tipo. Explicalos en "Descripción". | Según corresponda |

"Empresa" quiere decir que se carga en Gastos sin elegir vehículo ni chofer ni servicio.

Si necesitás un tipo de gasto que no está en la lista, pedile al encargado de sistemas que cree la nueva categoría. No lo cargues en otro tipo parecido.

### Gastos de un viaje

1. Abrí el servicio con el lápiz.
2. Tocá "Agregar Gasto", elegí el tipo (combustible, peaje, cocheras…) y cargá el monto.
3. Si lo pagó el chofer de su bolsillo, marcá "Abonado por el chofer (Reembolsable)": se le devuelve en su liquidación.
4. Guardá el servicio.

### Gastos generales

1. Andá a Gastos y tocá "Nuevo Gasto".
2. Completá "Fecha", "Tipo", "Monto" y "Descripción".
3. Si corresponde, elegí "Vehículo (Opcional)" y "Chofer (Opcional)". Los gastos que se imputan al costo por km de un auto (combustible, por ejemplo) exigen elegir el vehículo.
4. Tocá "Guardar".

### Reintegros al cliente

1. Dentro del servicio, tocá "Agregar Reembolso".
2. Escribí el concepto y el monto.
3. En "Evidencias (Opcional)" adjuntá la foto o el PDF del comprobante. Se pueden subir varios archivos de hasta 5 MB cada uno.
4. Guardá el servicio. Para ver un comprobante, tocá "Evidencia 1", "Evidencia 2", etc.

### Límites

- Un gasto que pertenece a una liquidación ya pagada no se puede borrar ni cambiar de monto, tipo o chofer (sí la descripción, la fecha o el auto). Vale tanto en la pantalla Gastos como dentro del servicio.
- Guardar un servicio ya pagado al chofer, por ejemplo para cambiar la tarifa del cliente, no toca sus gastos ni lo que se le pagó al chofer.

## 10. Liquidar a un chofer y registrar adelantos

La liquidación calcula cuánto se le paga a un chofer: sus viajes, menos los adelantos que recibió, más los gastos que pagó de su bolsillo. Una vez pagada, queda cerrada.

### Registrar un adelanto

1. Andá a Choferes › Adelantos y tocá "Nuevo Adelanto".
2. Elegí el chofer y completá fecha, monto y una nota.
3. Tocá "Guardar". Queda pendiente de descontar en su próxima liquidación.

### Armar una liquidación

1. Andá a Choferes › Liquidaciones y tocá "Nueva Liquidación".
2. En "Seleccionar Chofer" elegí el chofer y cargá el "Rango de Fechas (Para registro)".
3. El sistema trae lo pendiente de ese chofer en tres listas: "Servicios (Viajes)", "Adelantos a Descontar" y "Gastos del Chofer a Reembolsar (Pendientes)". Marcá lo que corresponde a esta liquidación.
4. Si hace falta, agregá un gasto puntual en "Gastos (A Reembolsar)" con "Agregar".
5. Revisá el total y escribí las "Observaciones (Para el reporte)" si las hay.
6. Tocá "Generar Liquidación". Recibe un código (LIQ-fecha-número).

Si el chofer cobra servicios en dólares, van en la misma liquidación, con su propio total: "A Pagar" muestra los pesos y, aparte, los dólares. No se suman entre sí. Los servicios en dólares que se le pagan en pesos se suman a los pesos. Los adelantos y los gastos se descuentan o suman sólo en los pesos. Si en un viaje fueron dos choferes, cada uno ve sólo su parte.

### Después de generarla

- **"Imprimir PDF"** genera el comprobante para el chofer.
- **"Editar"** permite corregirla mientras no esté pagada; al terminar, "Guardar Cambios".
- **"Registrar Pago"** la marca como pagada. Desde ese momento no se puede editar, ni tampoco sus adelantos ni sus gastos. Tampoco cambia lo que se le pagó al chofer por un servicio, aunque después se edite el servicio.

Si el total da negativo (el chofer recibió más adelantos que lo que le corresponde), al registrar el pago la diferencia queda como un adelanto nuevo, que se descuenta en la siguiente liquidación.

### Antes de liquidar, revisá

- Que no se liquiden servicios futuros: sólo los realizados hasta el día de la liquidación.
- Que el total coincida con lo que vas a pagar.

## 11. Clientes, choferes, autos y tarifas

Estas pantallas guardan los datos que se usan al cargar servicios. "Nuevo" da de alta. En Clientes y Choferes, tocar el nombre abre su ficha, donde se ven y editan sus datos; en Autos y Tarifas se edita con el lápiz.

### Clientes

| Campo | Para qué sirve |
| --- | --- |
| Nombre, Teléfono, Email | Datos del cliente. El nombre puede ser un apodo o una cuenta ("Sidersa - Corporativo") |
| Razón social | La que sale en la factura. Si está vacía, sale el nombre |
| CUIT y "Buscar en ARCA" | El botón trae razón social, domicilio y condición frente al IVA de ARCA para revisar y guardar. Varias cuentas de un mismo cliente pueden compartir CUIT |
| Domicilio | Obligatorio para emitir facturas en ARCA |
| Condición frente al IVA | Define la letra de la factura (sección 7). Exento y Consumidor Final: Factura B con el IVA incluido sin discriminar |
| Pide orden de compra | Cada reporte necesita su OC para facturar |
| Empresa del registro de FCE | Desde el monto mínimo de ARCA se le factura con FCE A |
| Precio KM Default, Precio KM Extra Default y precio por hora | Tarifa propia del cliente, que se copia a cada servicio nuevo |
| Enviar detalles | Marcalo si el cliente pide el detalle de los viajes antes de facturar: sus servicios pasan por Env. Detalles |
| Enviar facturas | Marcalo si al cliente se le factura |
| Días normales hasta facturar / hasta que paga | Con estos plazos el sistema detecta servicios estancados o cobros vencidos |
| Notas | Información interna |

La ficha del cliente tiene cinco pestañas:

- **Resumen** (sólo ADMIN y DIRECTOR): sus números, como en Estadísticas.
- **Datos**: los campos de la tabla; "Guardar" para confirmar.
- **Contactos**: las personas de la empresa a las que se les escribe (quién compra, quién paga), con cargo, teléfono, email y comentarios (por ejemplo "Recibe las facturas"). Botones para escribirles por WhatsApp o email.
- **Contratos**: los contratos y otros archivos del cliente, con su vigencia.
- **Servicios y facturas**: sus servicios del último año y todas sus facturas y notas, con el PDF.

### Contratos de un cliente

1. Abrí la ficha del cliente, pestaña "Contratos", y tocá "Subir contrato".
2. Elegí el archivo: PDF, Word o imagen (JPG, PNG), hasta 20 MB.
3. Poné un nombre y, si tiene, las fechas "Desde" y "Hasta". Sin "Hasta", queda como vigente sin vencimiento.
4. Tocá "Guardar".

Cada contrato muestra su estado: Vigente, Vence pronto (faltan 30 días o menos), Vencido o Todavía no empezó. Tocá el nombre para abrirlo; los Word se descargan. Con el lápiz se cambian el nombre, las fechas y las notas. Para cambiar el archivo, subí el nuevo y eliminá el anterior.

En el listado de Clientes, el ícono de la hoja aparece en los que tienen contratos y lleva directo a ellos. El sistema no manda avisos cuando un contrato está por vencer.

> **En desarrollo:** se le pidió al encargado de sistemas que la pantalla Clientes muestre la categoría de cada cliente y sume un tracker de referidos.

### Choferes

Datos personales (nombre, DNI, CUIT, fecha de nacimiento, domicilio), contacto (teléfono, email y contacto de emergencia), número de licencia y datos para pagarle (CBU o CVU, alias, banco y titular si no es el chofer). Si el CBU parece mal escrito, avisa. La fecha de vencimiento del carnet crea el vencimiento correspondiente (sección 12). En "Calendario de Google" se pega el ID de su calendario propio, para que vea sus servicios en el celular (sección 13).

La ficha del chofer tiene cuatro pestañas:

- **Resumen**: viajes, km y ganancia del año, lo que falta liquidar, adelantos sin descontar y los clientes con los que más viaja.
- **Datos**: los campos de arriba; "Guardar" para confirmar.
- **Documentos**: sus vencimientos y las renovaciones.
- **Liquidaciones y adelantos**: sus datos de pago, con botones para copiar el CBU y el alias, y sus liquidaciones y adelantos.

### Autos

- Patente (no se puede repetir), modelo y propiedad: propio o de terceros.
- Para autos propios, "Precio de compra" y "Fecha de compra" permiten ver cuándo recupera la inversión en "Ver rentabilidad".
- Las fechas de "Seguro", "VTV" y "Ruta / Habilitación" crean los vencimientos del auto.

### Tarifas (ADMIN y DIRECTOR)

Se administran desde "Configuración", en la lista de servicios.

1. Cada tarifa tiene un "Nombre de Tarifa" y precios por km, por hora y por km extra para el cliente, y por km y por hora para el chofer.
2. "Marcar como Favorita Predeterminada" hace que se proponga primero al cargar servicios.
3. El ajuste masivo aumenta todas las tarifas a la vez con un porcentaje por concepto ("KM (%)", "Hora (%)", "KM Ext. (%)" y los del chofer).

Cambiar una tarifa no modifica los servicios ya cargados: cada servicio guarda los precios del momento en que se cargó.

### Antes de borrar

No borres un cliente, chofer o auto que tenga servicios: los servicios quedarían sin él. El sistema sólo lo impide si tiene reportes o liquidaciones.

## 12. Vencimientos y recordatorios

El sistema avisa por correo antes de que venzan seguros, VTV, carnets y otros documentos, y recuerda las tareas de cada servicio.

### Cargar un vencimiento

1. Andá a Vencimientos y tocá "Nuevo Vencimiento".
2. Elegí el "Tipo" y la "Fecha de vencimiento".
3. Asocialo a un "Vehículo (opcional)" o a un "Chofer (opcional)".
4. En "Avisar con cuántos días de anticipación" indicá desde cuándo avisar (30 días, si no lo cambiás).
5. Tocá "Guardar".

Los vencimientos de seguro, VTV y habilitación de autos, y de carnet de choferes, también se cargan desde la ficha del auto o del chofer.

### Renovar

Cuando se renueva un documento, editá el vencimiento y poné la fecha nueva. El cambio queda en el historial: "Ver historial de este vencimiento" o "Ver historial completo".

### Avisos automáticos

| Aviso | Cuándo llega |
| --- | --- |
| Vencimientos próximos | Todas las mañanas, para los documentos dentro de su plazo de aviso |
| Tareas de servicios de mañana y de hoy | Todas las mañanas, para las tareas con "Avisar día antes / mismo día" |
| Recordatorio con hora | A la hora elegida en la tarea |
| Resumen del mes | El día 1 de cada mes |

Las tareas pendientes de todos los servicios también aparecen en "Mis Pendientes" de la pantalla de inicio.

## 13. Agenda: talleres, choferes y eventos

En la Agenda se carga cuándo un auto no está disponible (taller, service, VTV), cuándo un chofer no puede trabajar y cualquier otro evento. Todo aparece en el calendario de servicios, y si al cargar un servicio elegís un auto o un chofer que ese día no está disponible, el sistema te avisa. Son sólo avisos: nunca te impiden guardar.

### Cargar algo en la agenda

1. Andá a Agenda y tocá "Auto no disponible", "Chofer no disponible" o "Evento".
2. Elegí el auto (y el motivo: Taller, Service, VTV u Otro), el chofer (con un motivo opcional) o escribí el título del evento.
3. Elegí cuándo:
    - **Con horario** (la opción que viene marcada): el día y de qué hora a qué hora. Arranca en la próxima hora en punto y dura 1 hora; si cambiás la hora de inicio, la de fin se corre igual.
    - **Todo el día**: sólo el día.
    - **Varios días**: desde qué día hasta qué día, enteros.
4. Si querés, agregá una nota.
5. Tocá "Guardar".

Si en esos días ya hay servicios con ese auto o ese chofer, al guardar te los muestra para que revises si hay que cambiar algo. Lo que cargaste queda guardado igual.

### Services de los autos

Al cargar un auto con motivo "Service", poné a qué km se hizo ("Service de los") y a qué km toca el próximo. El próximo se propone 10.000 km después; cambialo si el manual del auto dice otra cosa.

Arriba de la Agenda, "Próximos services" muestra cada auto con cuántos km le faltan, el más cercano primero. Los km de hoy son una estimación: los del último service más los km de los viajes cargados desde entonces. La etiqueta se pone amarilla cuando faltan menos de 1.500 km y roja cuando ya toca.

### En el calendario y al cargar un servicio

- En el calendario, lo de la agenda aparece arriba de los servicios de cada día, con borde punteado. Pasá el mouse para ver las fechas y la nota.
- En el formulario del servicio, debajo de "Autos", aparece un aviso amarillo si el auto o el chofer no están disponibles en ese horario, o si tienen el seguro, la VTV o el carnet vencidos para esa fecha.
- Si el chofer o el auto ya están en **otro servicio que se pisa con ese horario**, aparece un aviso naranja "Choca con otro servicio" con el número de ese servicio, el cliente, el recorrido y el horario. Uno que termina justo cuando empieza el otro no avisa. Se puede guardar igual.
- En la lista de servicios, los de hoy en adelante que chocan con otro llevan un ícono naranja al lado de la fecha (en el celular, "Choca con #…"). Pasá el mouse para ver con cuál.
- No avisan el auto genérico "Auto" ni los choferes "Terceros", que pueden estar en varios viajes a la vez. Un servicio cargado con más de 24 horas de duración se toma como de una hora, porque casi siempre es una fecha de fin mal cargada.

### Editar o borrar

En la lista de la Agenda, usá el lápiz para editar y el tacho para borrar. Por defecto se ve de hoy en adelante; elegí "Todo" para ver lo anterior, o filtrá por auto o chofer.

### Verlo en Google Calendar

El sistema copia todo a tres calendarios de Google de LECMA, para verlo desde el celular o junto con tu calendario personal:

| Calendario | Qué tiene |
| --- | --- |
| LECMA · Servicios | Cada servicio no cancelado, con patente, recorrido, chofer y cliente (por ejemplo "AB123CD · Ros → KCC · Milton · Spoto"). Sin importes. En la descripción está el estado, el reporte y un enlace para abrirlo en LECMA |
| LECMA · Autos y choferes | Todo lo de la Agenda: talleres, services, días en que un chofer no puede y eventos |
| LECMA · Vencimientos | Seguros, VTV, carnets y demás vencimientos, el día que vencen |

Google es sólo para mirar: todo se carga y se cambia en LECMA, y Google se actualiza solo a los pocos segundos (y cada 10 minutos por las dudas). Si cambiás algo directamente en Google, la próxima actualización lo vuelve a dejar como está en LECMA. Se copian los servicios desde hace 60 días hasta dentro de un año.

Para verlos en tu Google Calendar, pedile a quien administra la cuenta de LECMA que te los comparta con "Ver todos los detalles de los eventos".

### Calendario de cada chofer

Cada chofer puede tener su propio calendario de Google con sólo sus servicios (recorrido, horario, auto, cliente, detalles y notas, sin importes) y sus días no disponibles. Para armarlo:

1. Entrá a calendar.google.com con la cuenta de LECMA y creá un calendario, por ejemplo "LECMA · Milton".
2. En "Configuración y uso compartido", compartilo con la cuenta de servicio del sistema (la que termina en iam.gserviceaccount.com) con "Hacer cambios en eventos".
3. Compartilo también con el mail del chofer, con "Ver todos los detalles de los eventos". Le llega un aviso de Google y lo ve en el celular.
4. Copiá el "ID del calendario" (en "Integrar el calendario") y pegalo en la ficha del chofer, en "Calendario de Google".

En unos segundos aparecen sus servicios. Si un servicio cambia de chofer, pasa del calendario de uno al del otro. Para que deje de verlo, sacale el acceso desde Google.

## 14. Estadísticas

La pantalla Estadísticas (ADMIN y DIRECTOR) muestra cuánto se facturó, cuánto se gastó y cuánto quedó, con filtros por año, mes, facturación, tipo de servicio y auto. Todo se puede bajar con el botón "Excel".

| Bloque | Qué muestra |
| --- | --- |
| Ganancias, Gastos Totales, Ganancia Neta, Margen de Ganancia | Resultado del período, después de pagar choferes y gastos |
| Impuestos (IVA) | El IVA que se resta de la Ganancia Neta: lo pagado o, si falta cargar el pago, una estimación |
| Dinero en la Calle / Atención: Cuentas por Cobrar | Lo facturado que todavía no se cobró |
| Facturación por KM y Costo Operativo por KM | Cuánto entra y cuánto cuesta cada kilómetro |
| Top Clientes | Clientes que más facturan |
| Rendimiento de Choferes | Viajes y montos por chofer |
| Ranking Vehículos | Rentabilidad de cada auto |
| Tipos de Servicio | Distribución por tipo |
| Resumen de Gastos | Gastos por tipo |
| En dólares | Sólo si hubo servicios en USD: lo cobrado, lo pendiente de cobro y lo que va a los choferes, en dólares y en pesos. No suma en ningún otro número |
| Kilómetros por mes | Los km de cada mes del año elegido al lado de los del año anterior, con los mismos filtros. Arriba dice cuántos km van en el año contra los mismos meses del año pasado; al pasar el mouse por un mes, la diferencia de ese mes. "Ver tabla" muestra los números |

### Ver lo que va con factura y sin factura

Arriba, elegí "Con factura" (factura A y monotributo), "Sin factura" o "Con y sin factura" (todo junto). Cambia toda la pantalla, los detalles y el Excel.

- **IVA:** es entero de lo que va con factura. En "Sin factura" es cero.
- **Gastos:** con cualquier filtro se restan sólo los cargados a un servicio. Los generales (seguro, patente, etc.) quedan afuera, así que la ganancia se ve más alta y las dos partes juntas no dan la Ganancia Neta total.
- **Viaje con varios clientes, unos con factura y otros sin:** cada parte suma en su lado. El pago al chofer, los km y los gastos van con el cliente principal.
- **Dólares:** los servicios en USD no se facturan, así que aparecen en "Sin factura", siempre en su línea aparte.

### Más detalle

- **Un cliente:** en Clientes, tocá su nombre y abrí la pestaña "Resumen" de la ficha.
- **Un auto:** en Autos, el ícono "Ver rentabilidad". Para autos propios con precio de compra, muestra cuándo se recupera la inversión.

### Cómo leer los números

- El margen de un servicio es su total menos el pago al chofer menos sus gastos.
- Los servicios cancelados no se cuentan.
- **IVA:** desde octubre de 2026 se resta lo que pagaste, cargado como gasto tipo "IVA". Cada pago cuenta para el mes anterior: el que hacés en noviembre es el de octubre. Mientras no lo cargues, se estima con el IVA facturado. Esos pagos no aparecen en Gastos Totales. Si filtrás por auto o tipo de servicio, es siempre una estimación.
- Un viaje con varios clientes suma lo que pagan todos, pero cuenta como un viaje y sus km una sola vez. En la ficha de los otros clientes no aparecen costos: el chofer y los gastos están en el principal.
- Un viaje del último día del mes después de las 21 h puede aparecer en el mes siguiente, porque el sistema agrupa los meses en hora UTC.

Para preguntas que estas pantallas no responden, usá el asistente de IA (sección 15).

### Noticias y costos (ADMIN y DIRECTOR)

En el menú, "Noticias y costos". Sirve para seguir lo que cuesta trabajar y saber cuándo actualizar precios. No tiene horario fijo: se actualiza sola la primera vez que alguien la abre en el día (arriba aparece "Buscando los precios y las noticias de hoy…" y en uno o dos minutos se refresca). Los días que nadie la abre no se gasta nada.

- **Combustible:** precio de nafta súper, premium, gasoil, gasoil premium y GNC en Rosario. Es la mediana de las estaciones que informaron su precio a la Secretaría de Energía en los últimos meses, en horario diurno. Si en Rosario hay pocas estaciones, se usa toda la provincia y lo dice. Cada uno muestra la suba del mes, del año y de los últimos 12 meses.
- **IPC (inflación):** el dato del INDEC para todo el país. El INDEC lo publica a mediados del mes siguiente, así que siempre va un mes atrasado.
- **Tu tarifa por km:** el precio por km de la tarifa favorita (la base), con su nombre. Con "Tarifa" (arriba de la comparación) elegís otra: la tarjeta, la comparación, el gráfico de evolución y la calculadora pasan a usar esa, y la pantalla la recuerda para la próxima vez. Los meses anteriores salen de los cambios de tarifa anotados en la auditoría; si una tarifa se cambió antes de que existiera la auditoría, esos meses no aparecen.
- **"¿Tus precios acompañan los costos?":** cuánto subieron la nafta, la inflación y tu tarifa por km desde el mismo mes (el que está elegido en "Comparar desde", en el gráfico de Evolución).
- **Calculadora de ajuste de precios:** para saber cuánto cobrar hoy un precio que pusiste antes.
  1. Elegí qué querés actualizar: el precio por km, un servicio u otro. Con "Precio por km" aparece un botón para traer el precio por km de ese mes de la tarifa elegida.
  2. Cargá el precio y el mes en que lo pusiste, y a qué mes lo querés llevar (viene el último con datos).
  3. Poné cuánto pesa cada costo: inflación (IPC), un combustible a elección y un aumento fijo con su porcentaje (por ejemplo, el de un decreto o un acuerdo). Se cargan con la barrita o escribiendo el número. Si al subir uno se pasa de 100%, los otros bajan solos en proporción. Lo que no asignes "queda igual". Los botones de arriba cargan combinaciones comunes, como 50% IPC + 50% combustible.
  4. A la derecha (abajo en el celular) sale el precio nuevo, cuánto subió y una tabla con lo que aporta cada costo. La barra de colores muestra cómo se reparte el precio entre los costos.

  Los pesos no pueden sumar más de 100%. Si el IPC del mes elegido todavía no salió, usa el último publicado y lo aclara. Los pesos quedan guardados en tu navegador para la próxima vez.
- **Evolución:** las tres líneas valen 100 en el mismo mes, así se comparan parejo; 130 quiere decir que subió 30% desde ese mes. Viene elegido el primer mes en que las tres tienen dato y se cambia con "Comparar desde". Si la historia de tu tarifa arranca más tarde (por ejemplo, en mayo), lo avisa. "Ver tabla" muestra los números de cada mes.
- **Noticias de transporte:** se buscan noticias de decretos y normas, combustible, transporte, rutas y peajes de Rosario, Santa Fe y el país. La IA elige las que le sirven a LECMA y escribe un resumen corto. El resumen sale sólo del titular: antes de decidir algo, abrí la nota original con el título. Arriba se filtra por tema.

ADMIN tiene el botón "Actualizar ahora" para volver a buscar en el mismo día (por ejemplo, si la búsqueda automática falló). Las noticias usan la IA y tienen un tope de gasto por día; el gasto del mes se ve al pie y en Estado del sistema, junto con el del asistente.

## 15. Usar el asistente de IA

El asistente es un chat al que le podés preguntar en lenguaje común por los datos del sistema, pasarle órdenes de compra para identificarlas y pedirle cambios. Los cambios nunca se hacen solos: te muestra la propuesta y vos tocás "Confirmar".

### Hacer una consulta

1. Andá a Inteligencia Artificial › Asistente.
2. Escribí la pregunta y tocá "Enviar" (o Enter).
3. Mientras trabaja muestra lo que está haciendo ("Consultando los datos…"). Las respuestas largas vienen como tabla, con botón "Excel" para descargarla, o como gráfico.

El asistente recuerda la conversación: podés seguir con "y en septiembre?" o "pasá el segundo a pagado".

También responde dudas sobre cómo usar el sistema ("¿cómo registro un cobro parcial?", "¿por qué no me aparece el botón Pagado?"). Para eso lee este manual y te da los pasos que corresponden a tu rol.

### Ejemplos

| Para | Preguntá algo como |
| --- | --- |
| Buscar | "Servicios de Sidersa en agosto que todavía no se facturaron" |
| Filtrar a medida | "Viajes con más de 3 horas de espera este mes, por chofer" |
| Gastos | "¿Cuánto gastamos en combustible por auto en septiembre? Mostralo en un gráfico" |
| Cobranzas | "¿Qué clientes nos deben facturas de hace más de 60 días?" |
| Comparar | "Margen por cliente este trimestre contra el anterior" |
| Historial | "¿Cuándo se pagó el REP-0123 y quién lo marcó?" (sólo ADMIN) |
| Vencimientos | "¿Qué seguros vencen en los próximos 30 días?" |

Las preguntas de análisis financiero (márgenes, facturación total, rankings) están disponibles para ADMIN y DIRECTOR.

### Identificar órdenes de compra

1. Tocá el clip y adjuntá la orden en PDF o foto. Podés adjuntar hasta 5 archivos a la vez.
2. Escribí algo como "¿A qué servicio corresponde cada una?" y enviá.
3. Para cada orden te muestra el servicio más probable, con su reporte, su factura y por qué lo eligió (importe, cliente, fecha, trayecto). Si dos servicios quedan parejos, te dice qué dato falta para decidir.

Si la orden de pago trae el número de nuestra factura (por ejemplo 00001-00000003), el asistente lo compara con el del sistema (F003) y eso manda sobre el importe. Sirve cuando un cliente tiene varios viajes por el mismo monto.

### Cargar la semana de un cliente desde una foto

Cuando un cliente manda la planilla de sus viajes (foto, captura o PDF), el asistente arma todos los servicios juntos.

1. Tocá el clip y adjuntá la foto.
2. Escribí algo como "Cargá estos viajes de Mariela Spoto" y enviá. Si un viaje lo hace otro chofer, decilo en el mismo mensaje ("el jueves lo hace Javier").
3. Aparece una tabla con un viaje por fila: fecha, recorrido, pasajeros y hora, chofer, tarifa y km.
4. Revisala. Podés cambiar el chofer o la tarifa de cualquier viaje y destildar los que no van. **Si un viaje cae en feriado, cambiale la tarifa a la de feriados**: eso el sistema no lo sabe solo.
5. Tocá "Crear N servicios".

Lo que la planilla no dice se completa con cómo se vienen cargando los viajes de ese cliente: el chofer es el que hizo la mayoría de los últimos 10 viajes, y el auto y los km son los habituales de cada recorrido. La **tarifa** es la del último viaje parecido de ese cliente, mirando el tipo de día: un domingo toma la que se usó el último domingo (por ejemplo, la de domingos de KCC) y el resto de los días, la común. Se aplica con los precios de hoy de esa tarifa, así que si la actualizaste en Configuración, toma los valores nuevos. Si no encuentra ninguna, la fila avisa "Sin tarifa" en naranja: elegila antes de confirmar, porque si no el servicio queda con precios en cero. Cada viaje dura 1 hora, salvo que la planilla diga a qué hora termina. Los nombres que aparecen en la planilla y no son pasajeros (por ejemplo, a quién se la mandan) no se toman como chofer.

Los viajes que ya están cargados aparecen destildados con el aviso "Ya está cargado" y el número de servicio, así no se duplican. Si una fila tiene todos los datos queda en Pendiente, como al cargarla a mano; si le falta chofer, auto, km o tarifa, queda en Creado.

### Cargar los remitos de combustible

Cuando la estación de servicio manda el listado de remitos de la cuenta corriente (PDF o foto), el asistente carga todos los gastos juntos y saltea los que ya están.

1. Tocá el clip y adjuntá el listado.
2. Escribí algo como "Cargá estos combustibles" y enviá.
3. Aparece una tabla con un remito por fila: fecha y hora, producto con litros, precio y número de remito, auto, chofer e importe, con el total abajo.
4. Revisala. Podés cambiar el auto o el chofer y destildar los que no van.
5. Tocá "Cargar N gastos".

El auto sale de la patente y el chofer del nombre, aunque el listado los traiga cortados ("AB 286 T", "MILTON EMA"). Si una patente no alcanza para saber qué auto es, la fila avisa "No encontré el auto": elegilo antes de confirmar.

Los que ya están cargados vienen destildados: "Ya está cargado" si el número de remito ya figura en un gasto, o "Parece cargado" si hay uno del mismo día y por el mismo importe (los que se cargaron a mano sin el número). Si igual querés cargarlo, tildalo. El asistente también controla que litros × precio dé el importe y que la suma dé el total del listado, y avisa si algo no cierra.

Quedan como gastos de la empresa, con el número de remito en la descripción: no se le deben al chofer y no entran en su liquidación. Se ven en Gastos.

### Pedir cambios

Podés pedirle que cree un servicio (por ejemplo, pegando el mail del cliente), que edite datos de uno o que le cambie el estado.

1. El asistente arma la propuesta y la muestra en una tarjeta con lo que va a hacer.
2. Revisala y tocá "Confirmar" para hacerlo o "Cancelar" para descartarlo.
3. La tarjeta pasa a "Hecho", "Cancelado" o "Falló", con el motivo.

El asistente aplica las mismas reglas que la pantalla: no saltea estados (salvo ADMIN) y no cambia km, horas ni chofer de un servicio ya facturado o liquidado. Los servicios que crea quedan en Creado para que los completes en el formulario.

### Conversaciones

- "Nueva conversación" empieza de cero; conviene usarla al cambiar de tema.
- "Conversaciones anteriores" vuelve a abrir una charla, con sus tablas y propuestas.
- El tacho borra la conversación abierta. Cada usuario ve sólo las suyas.
- "Ver cómo lo resolvió" muestra las consultas que hizo, para verificar de dónde salen los números.

Si el asistente no puede responder algo, lo registra para que el equipo lo revise en Preguntas sin resolver.

## 16. Encuestas de satisfacción y vouchers

### Enviar una encuesta

1. En la lista de servicios marcá uno o varios servicios del mismo cliente, o abrí un servicio.
2. Tocá "Generar Encuesta".
3. Copiá el enlace y compartilo con el cliente por WhatsApp o mail. Es único para ese servicio y se responde una sola vez.

El cliente lo abre sin usuario ni contraseña y responde cómo estuvo el viaje, qué tan probable es que recomiende LECMA y qué se podría mejorar.

### Ver los resultados (ADMIN y DIRECTOR)

En Encuestas se ven el promedio general, el promedio por chofer, el NPS (índice de recomendación), el ranking de choferes y de clientes, y cada respuesta con sus comentarios. Sólo un ADMIN puede borrar una respuesta.

### Generar un voucher

El voucher es el comprobante del viaje para el pasajero.

1. Marcá los servicios en la lista; tienen que ser del mismo cliente.
2. Tocá "Generar Voucher". Se descarga el PDF.

El voucher muestra el tipo de auto indicado en "Tipo de Vehículo (para Voucher)" del servicio.

## 17. Administrar usuarios (ADMIN y DIRECTOR)

Cada persona tiene que tener su propio usuario: así el sistema registra quién hizo cada cambio.

### Dar de alta un usuario

1. Andá a Usuarios y tocá "Nuevo usuario".
2. Completá "Nombre", "Email" y "Contraseña".
3. Elegí el "Rol" (sección 1).
4. Tocá "Guardar" y pasale el correo y la contraseña por un medio privado.

Usá una contraseña larga y única: el sistema todavía no exige un mínimo.

### Cambiar contraseña, rol o bloquear

1. Tocá el lápiz del usuario.
2. Para cambiar la contraseña, escribila en "Nueva contraseña (opcional)"; si lo dejás vacío, no cambia.
3. Para desbloquearlo o bloquearlo, usá "Usuario bloqueado".
4. Tocá "Guardar".

Los usuarios no se borran: cuando alguien deja la empresa, bloquealo. Un usuario bloqueado no puede entrar, aunque tenga una sesión abierta.

### Reglas

- Sólo un ADMIN puede crear otro ADMIN o darle ese rol a alguien.
- Un DIRECTOR no puede modificar a un ADMIN.
- La columna "Último acceso" muestra cuándo entró cada uno por última vez; sirve para detectar usuarios que ya no se usan.

## 18. Estado del sistema (sólo ADMIN)

La pantalla Estado del sistema muestra de un vistazo si todo funciona y se actualiza sola cada minuto.

| Bloque | Qué muestra |
| --- | --- |
| Etiquetas de arriba | Si las migraciones de la base están al día, si las pantallas y el servidor tienen la misma versión, si la base de datos responde, si el aviso de errores (Sentry) está activo, si el asistente tiene su clave, el estado del respaldo y el de ARCA |
| Aviso "Hay que revisar la última subida" | Aparece en rojo sólo si falta correr una migración, si una quedó a medias o si las pantallas y el servidor quedaron en versiones distintas. Dice qué falta y qué hacer |
| Pedidos, errores y tiempo de respuesta | Cuánto se usó el sistema en las últimas 24 horas, qué parte terminó en error y cuánto tardan las respuestas |
| Asistente de IA | Consultas y costo del mes |
| Etiqueta de respaldo | "Respaldo al día" si el último respaldo bueno tiene menos de 26 horas; "Respaldo atrasado" si no |
| Historial | Tres gráficos con el período que elijas (24 horas, 7, 30 o 90 días): pedidos (en rojo los que dieron error), tiempo de respuesta y uso del servidor (CPU, memoria y disco). Hasta 7 días se ven hora por hora; más, día por día |
| Servidor | Uso de CPU, memoria y disco, en verde, naranja o rojo según qué tan cerca están del límite |
| Base de datos | Tiempo de respuesta, tamaño y conexiones abiertas, y los pedidos más lentos |
| Base de datos: qué ocupa | Las 10 tablas más grandes, con cuántas filas tienen y cuánto ocupan, y el tamaño de la base al cierre de cada mes con cuánto creció |
| Servicios externos | Una fila por cada servicio de afuera (ARCA, Google Calendar, Sentry, asistente de IA y correo de la web): si está configurado, si anda y su último error. En ARCA, además: si sus servidores responden (se consulta cada 5 minutos), cuándo vence el certificado (avisa en naranja 60 días antes), el último comprobante emitido y el último rechazo, si hubo uno después |
| Archivos guardados | Cuántos archivos y cuánto ocupan los reportes, los comprobantes y facturas y las liquidaciones, y cuántos llevó el último respaldo. Avisa si al respaldo le faltan archivos |
| Usuarios | Quién está conectado ahora (usó el sistema en los últimos 15 minutos), cuándo fue el último uso y el último ingreso de cada uno |
| Respaldos (base de datos y archivos) | Cuándo fue el último respaldo automático bueno, su tamaño (avisa si salió mucho más chico que el anterior, señal de que quedó incompleto) y los últimos 10 intentos, automáticos y manuales, con cuántos archivos llevó cada uno. El botón "Hacer un respaldo ahora" pide uno al servidor: arranca en menos de un minuto, tarda unos minutos y se sube a Google Drive. Los manuales no borran ningún respaldo anterior, ni en el servidor ni en Drive |
| Seguridad: ingresos al sistema | Para hoy, 7 o 30 días: ingresos correctos, intentos fallidos y por qué fallaron, usuarios bloqueados, las IPs y cuentas con más fallos, los ingresos desde un lugar nuevo (una IP que esa persona no usó en los 90 días anteriores) y la lista de intentos, con buscador y filtro "Sólo fallidos" |
| Errores abiertos | Los errores de las últimas 24 horas registrados en Sentry, con cuántas veces pasaron, a cuántos usuarios y un enlace al detalle. Se pueden buscar, filtrar por proyecto y nivel, ordenar y paginar; "Ver todo en Sentry" abre la lista completa |

El historial se arma con lo que se guarda una vez por hora desde la versión 2.2.0 (se conserva un año), más la hora en curso. Las horas sin barra no tienen datos: el servidor estaba apagado o todavía no se guardaba. En 7 días, el eje marca el comienzo de cada día; pasá el mouse para ver la hora. Un ingreso "desde un lugar nuevo" no siempre es un problema (otra red de wifi, el celular): conviene revisarlo sólo si la persona no lo reconoce.

## 19. Preguntas frecuentes

| Pregunta o mensaje | Respuesta |
| --- | --- |
| No encuentro un servicio viejo en General o Pagados | Cambiá el período a "Todo": por defecto se muestran los últimos 3 meses |
| El servicio no tiene la flecha para avanzar | En Env. Detalles y A Facturar se avanza armando el reporte o facturando; en Pagado y Cancelado ya no hay pasos |
| "No tenés permisos para forzar un cambio de estado" | Quisiste saltear un paso. El mensaje dice cuál corresponde; si hay que corregir el estado, pedíselo a un ADMIN |
| No aparece el botón "Pagado" en el reporte | El reporte todavía no está en Pendiente Pago: facturalo o tocá "Pendiente Pago" primero |
| "No se puede armar el reporte" | Revisá que todos los servicios sean del mismo cliente, no estén en otro reporte y no estén pagados, cancelados ni en Creado |
| Fueron dos choferes o pagan varios clientes | Se carga en un solo servicio: "+ Segundo chofer" o "+ Otro cliente" (sección 4) |
| El servicio queda en Creado | Falta un dato obligatorio: cliente, fechas, origen, destino, chofer, auto o un total mayor que cero |
| Edité un servicio ya facturado | La factura registrada no cambia: avisá al administrador |
| "Hay servicios que ya están facturados" | Esos servicios ya tienen factura; para cambiarles el número usá el lápiz del número de factura |
| "Ya hay una factura cargada con ese número" | Ese comprobante ya está registrado en otro servicio: revisá tipo, punto de venta y número |
| "El cliente no tiene un CUIT válido" | Corregí el CUIT en Clientes (11 números, con o sin guiones) y volvé a emitir |
| "Falta el domicilio del cliente" | Cargalo en Clientes (o tocá "Buscar en ARCA") y volvé a emitir |
| "Le corresponde Factura B" / "Factura A" | La letra no coincide con la condición frente al IVA del cliente: cambiá el comprobante o corregí la condición en Clientes |
| "Falta la orden de compra" | El cliente pide OC: cargala en la columna "OC del cliente" de cada reporte |
| "ARCA no tiene ese CUIT" al buscar | Revisá el CUIT; si está bien, cargá los datos a mano |
| "ARCA rechazó el comprobante: …" | Leé el motivo que da ARCA; si no se entiende, avisá al administrador. No se emitió nada |
| "ARCA tiene el comprobante … que no está en LECMA" | Se cortó una emisión anterior a la mitad: avisá al administrador antes de seguir facturando |
| El PDF no se abre | Permití las ventanas emergentes del sitio en el navegador y probá de nuevo |
| "Tu sesión venció" | Volvé a ingresar la contraseña; lo que estabas haciendo se completa |
| El asistente dio un número raro | Abrí "Ver cómo lo resolvió" para ver la consulta que hizo, y repreguntá aclarando el período o el filtro |

Si algo no está en este manual o un error se repite, avisá al administrador del sistema con el mensaje exacto y el servicio o reporte afectado.
