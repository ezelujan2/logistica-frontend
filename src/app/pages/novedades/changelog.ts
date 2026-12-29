// Registro de versiones que ve el equipo en "Novedades y ayuda".
//
// Cómo publicar una versión nueva:
//   1. Agregar la entrada ARRIBA de todo (la primera es la versión actual).
//   2. Poner el mismo número en "version" de package.json de este proyecto y
//      del backend: la pantalla avisa si las dos partes no coinciden.
//   3. Si cambió cómo se usa algo, actualizar public/manual-usuario.md.
//   4. Al desplegar, marcar el commit en git: git tag v<versión>.
//
// Numeración: MAYOR.MENOR.CORRECCIÓN. Cambios grandes o que cambian la forma
// de trabajar suben la primera cifra; funciones nuevas, la segunda; arreglos,
// la tercera.
//
// Los textos son para el equipo, no para técnicos: qué cambia en su trabajo.

export type ChangeKind = 'nuevo' | 'mejora' | 'correccion' | 'seguridad' | 'importante';

export interface Release {
    version: string;
    /** Fecha de publicación, AAAA-MM-DD. */
    date: string;
    title: string;
    changes: { kind: ChangeKind; text: string }[];
}

export const RELEASES: Release[] = [
    {
        version: '2.18.1',
        date: '2026-12-29',
        title: 'Arreglos de mantenimiento',
        changes: [
            { kind: 'correccion', text: 'En la tabla de Servicios, los filtros de Clientes, Choferes y Estado se cerraban al querer escribir en el buscador.' },
            { kind: 'correccion', text: 'En Noticias, los precios de los combustibles vuelven a actualizarse solos: la Secretaría de Energía había cambiado la dirección del archivo.' },
            { kind: 'seguridad', text: 'Los formularios de cotización y contacto de la página limitan cuántos mensajes seguidos puede mandar una misma persona, para frenar el spam.' },
            { kind: 'mejora', text: 'Se actualizó la librería que envía los mails.' }
        ]
    },
    {
        version: '2.18.0',
        date: '2026-12-29',
        title: 'Pantallas actualizadas y calendarios en castellano',
        changes: [
            { kind: 'mejora', text: 'Los calendarios, las listas vacías y las confirmaciones de borrado están en castellano en todo el sistema. Antes, en varias pantallas aparecían en inglés.' },
            { kind: 'correccion', text: 'En el celular, al cargar una nota de crédito o débito, el campo de la fecha se salía de la ventana.' },
            { kind: 'mejora', text: 'Se actualizó Angular, la base con la que están hechas las pantallas. Todo se usa igual que antes.' }
        ]
    },
    {
        version: '2.17.2',
        date: '2026-12-29',
        title: 'Servidor actualizado',
        changes: [{ kind: 'mejora', text: 'El sistema pasó a una versión más nueva de Node, el motor que lo hace funcionar, con soporte hasta 2028. No cambia nada en las pantallas.' }]
    },
    {
        version: '2.17.1',
        date: '2026-12-29',
        title: 'Actualización de seguridad',
        changes: [{ kind: 'mejora', text: 'Se actualizaron las librerías que usa el sistema, con sus arreglos de seguridad. No cambia nada en las pantallas.' }]
    },
    {
        version: '2.17.0',
        date: '2026-12-29',
        title: 'Contratos en la ficha del cliente',
        changes: [
            { kind: 'nuevo', text: 'La ficha de cada cliente tiene una pestaña "Contratos" para subir archivos (PDF, Word o imagen) con sus fechas. Muestra cuáles están vigentes, cuáles vencen pronto y cuáles vencieron.' },
            { kind: 'nuevo', text: 'En el listado de Clientes, los que tienen contratos cargados muestran un ícono que lleva directo a ellos.' }
        ]
    },
    {
        version: '2.16.0',
        date: '2026-12-29',
        title: 'Estadísticas con y sin factura',
        changes: [
            { kind: 'nuevo', text: 'En Estadísticas hay un filtro para ver sólo lo que va con factura, sólo lo que va sin factura, o todo junto. Cambia las tarjetas, los gráficos, los rankings, lo pendiente de cobro, los detalles y el Excel.' },
            { kind: 'correccion', text: 'En las liquidaciones aparecían gastos de los servicios que no había pagado el chofer, y al editarlas se sumaban al total. Ahora sólo van los marcados "Abonado por el chofer" y los que agregás a mano.' },
            { kind: 'mejora', text: 'El tipo de facturación "Informal" ahora se llama "Sin factura" en todo el sistema. Los servicios ya cargados no cambian.' },
            { kind: 'correccion', text: 'En Estadísticas, los filtros de tipo de servicio y de autos aparecían en blanco: ahora dicen qué son.' },
            { kind: 'mejora', text: 'Cuando hay un filtro puesto, Estadísticas aclara que los gastos generales no se restan de la ganancia.' }
        ]
    },
    {
        version: '2.15.0',
        date: '2026-12-27',
        title: 'Servicios en dólares: chofer en pesos y reembolsos en USD',
        changes: [
            { kind: 'nuevo', text: 'En un servicio en dólares podés elegir si al chofer le pagás en dólares o en pesos. Si es en pesos, en su liquidación se suma a los pesos.' },
            { kind: 'nuevo', text: 'En un servicio en dólares, cada gasto a reembolsar por el cliente puede ser en pesos o en dólares. El reporte los muestra en tablas separadas, con un total para cada moneda.' },
            { kind: 'importante', text: 'Lo que se le paga en pesos al chofer por un servicio en dólares no se resta de la ganancia en pesos: se ve en Estadísticas, en la línea "En dólares".' }
        ]
    },
    {
        version: '2.14.0',
        date: '2026-12-26',
        title: 'Un solo reporte con pesos y dólares',
        changes: [
            { kind: 'nuevo', text: 'Un reporte puede juntar servicios en pesos y en dólares del mismo cliente. El resumen y el PDF muestran un total para cada moneda, sin sumarlos.' },
            { kind: 'importante', text: 'Los servicios que llevan factura no pueden ir en un reporte con dólares: el sistema avisa cuáles son y van en un reporte aparte.' },
            { kind: 'importante', text: 'Si el cliente paga primero una de las dos monedas, marcá esos servicios como pagados con la flecha verde. El reporte pasa a Pagado cuando se cobra todo.' }
        ]
    },
    {
        version: '2.13.2',
        date: '2026-12-26',
        title: 'Varios clientes: el detalle también pasa a todos',
        changes: [
            { kind: 'correccion', text: 'Viajes con varios clientes: al cambiar en el servicio principal el detalle, el tipo de servicio o el tipo de vehículo, ahora cambian también en los de los otros clientes, y se rehacen sus reportes. Antes pasaban sólo la fecha y el recorrido.' },
            { kind: 'mejora', text: 'En la parte de otro cliente esos datos se ven, pero se cambian en el servicio principal. Los comentarios que salen en el reporte siguen siendo de cada cliente.' },
            { kind: 'correccion', text: 'Si cambia el monto que paga otro cliente, el reporte del cliente principal se actualiza en el momento.' },
            { kind: 'importante', text: 'Si un viaje quedó con el detalle viejo en alguno de los clientes, abrí el servicio principal y guardalo: se corrige solo.' }
        ]
    },
    {
        version: '2.13.1',
        date: '2026-12-26',
        title: 'Varios clientes por monto: al principal le queda el resto',
        changes: [
            { kind: 'correccion', text: 'Viajes con varios clientes que pagan un monto: ahora ese monto se resta del total del viaje y el cliente principal paga el resto. Por ejemplo, en un viaje de $900.000 donde uno paga $150.000 y otro $600.000, al principal le quedan $150.000. Antes quedaba con los $900.000.' },
            { kind: 'mejora', text: 'Al agregar otros clientes, el formulario muestra el total del viaje y cuánto le queda a cada uno mientras cargás.' },
            { kind: 'importante', text: 'Si cargaste un viaje con montos en la 2.13.0, abrí el servicio principal, revisá el total y guardalo: se corrige solo.' }
        ]
    },
    {
        version: '2.13.0',
        date: '2026-12-24',
        title: 'Servicios en dólares, dos choferes y varios clientes',
        changes: [
            { kind: 'nuevo', text: 'Servicios en dólares: al cargar un servicio se elige la moneda. En USD se ponen dos montos cerrados (lo que paga el cliente y lo que cobra el chofer), no se factura y el reporte sale en USD.' },
            { kind: 'importante', text: 'Los dólares no se mezclan con los pesos: no suman en ningún número de Estadísticas. Se ven aparte, en una línea con lo cobrado, lo pendiente y lo que va a los choferes. Un reporte va en una sola moneda.' },
            { kind: 'nuevo', text: 'Dos choferes en un mismo servicio, con el botón "+ Segundo chofer": cada uno con su monto y su propia liquidación. Si no se pone otro monto, el segundo cobra lo mismo que el primero.' },
            { kind: 'nuevo', text: 'Varios clientes en un mismo viaje, con el botón "+ Otro cliente": se agregan los que hagan falta y cada uno paga un porcentaje o un monto, con su propio total, reporte y factura. Los km, el chofer y el auto se cuentan una sola vez. Ya no hace falta cargar el viaje dos veces.' },
            { kind: 'nuevo', text: 'Cuando el servicio principal pasa a Pendiente, pasan también los de los otros clientes. Desde ahí, cada uno sigue por su lado hasta cobrarse.' },
            { kind: 'nuevo', text: 'Liquidaciones con dólares: los servicios en USD van en la misma liquidación que los de pesos, con un total para cada moneda. Los adelantos y los gastos se cuentan sólo en los pesos.' },
            { kind: 'correccion', text: 'Ganancia Neta: el IVA se restaba dos veces, por lo facturado y por el pago cargado como gasto. Desde octubre 2026 se resta sólo lo que se pagó; cada pago cuenta para el mes anterior. Si el pago todavía no está cargado, se estima con lo facturado.' },
            { kind: 'mejora', text: 'Historial del servicio (sólo ADMIN): ahora también está dentro del formulario, así que se puede ver abriendo el servicio desde el calendario.' },
            { kind: 'correccion', text: 'Al borrar un servicio que no se puede borrar (facturado o liquidado), ahora aparece el motivo. Antes no pasaba nada.' }
        ]
    },
    {
        version: '2.12.2',
        date: '2026-12-19',
        title: 'Facturas sin duplicados y montos en formato argentino',
        changes: [
            { kind: 'seguridad', text: 'Facturar en ARCA: si dos personas (o dos pestañas, o un reintento cuando ARCA tarda) facturaban los mismos servicios al mismo tiempo, podían salir dos facturas válidas en ARCA. Ahora sale una sola: la segunda se frena antes de pedir el CAE y avisa en qué factura quedaron los servicios. Lo mismo con las notas de crédito que anulan una factura.' },
            { kind: 'mejora', text: 'Todos los montos y números de la app se ven como se escriben acá: $ 1.234,56 (punto para los miles y coma para los decimales). Antes muchas pantallas mostraban $1,234.56.' },
            { kind: 'importante', text: 'En los campos de importes y precios, los decimales van con coma. El punto del teclado numérico escribe la coma solo.' }
        ]
    },
    {
        version: '2.12.1',
        date: '2026-11-25',
        title: 'PDF del reporte',
        changes: [
            { kind: 'correccion', text: 'PDF del reporte: cuando un reporte tenía descuento y discriminaba IVA, la tabla se pasaba del ancho de la hoja y se cortaba la columna TOTAL. Ahora entra siempre.' },
            { kind: 'mejora', text: 'PDF del reporte: con descuento, el subtotal aparece en todas las filas (en las que no tienen descuento es igual al neto, con "—" en Desc.), y la fecha sale "16/11/26 08:00" en vez de "08:00 a. m.".' }
        ]
    },
    {
        version: '2.12.0',
        date: '2026-11-21',
        title: 'Kilómetros por mes y calculadora más clara',
        changes: [
            { kind: 'nuevo', text: 'Estadísticas: gráfico de kilómetros por mes, el año elegido al lado del anterior, con cuántos km van en el año contra los mismos meses del año pasado. Respeta los filtros de tipo de servicio y auto, y tiene vista de tabla.' },
            { kind: 'mejora', text: 'Noticias y costos: la calculadora de ajuste de precios tiene otro diseño, en dos pasos, con barritas para los pesos, una barra que muestra el reparto y el resultado al costado. Si subís un peso y se pasa de 100%, los otros bajan solos en proporción.' },
            { kind: 'nuevo', text: 'Noticias y costos: se puede elegir qué tarifa comparar (viene la favorita). La tarjeta, la comparación, el gráfico de evolución y la calculadora pasan a usar esa tarifa, y la pantalla recuerda la elegida.' },
            { kind: 'correccion', text: 'Noticias y costos: en Evolución todas las líneas valen 100 en el mismo mes. Antes, tu tarifa arrancaba en 100 recién en mayo (cuando empieza su historia) y no se podía comparar. Ahora se elige desde qué mes comparar, y "¿Tus precios acompañan los costos?" usa ese mismo mes.' },
            { kind: 'mejora', text: 'Noticias y costos ya no se actualiza todos los días a las 7: se actualiza la primera vez que alguien abre la pantalla en el día. Mientras busca, arriba aparece un aviso y la pantalla se refresca sola. Los días que nadie la abre no se gasta nada de IA.' }
        ]
    },
    {
        version: '2.11.0',
        date: '2026-11-20',
        title: 'Noticias y costos',
        changes: [
            { kind: 'nuevo', text: 'Pantalla "Noticias y costos" (ADMIN y DIRECTOR): precio de nafta, gasoil y GNC en Rosario, inflación del INDEC y el precio por km de tu tarifa base, con la suba del mes, del año y de los últimos 12 meses.' },
            { kind: 'nuevo', text: 'Comparación de 12 meses entre nafta, inflación y tu tarifa por km, con un gráfico de evolución y la tabla de cada mes, para saber cuándo actualizar precios.' },
            { kind: 'nuevo', text: 'Noticias de transporte del día (decretos, combustible, rutas y peajes de Rosario, Santa Fe y el país), elegidas y resumidas por la IA, con el link a la nota original.' },
            { kind: 'nuevo', text: 'Calculadora de ajuste de precios (polinómica): ponés un precio de un mes, cuánto pesa la inflación, el combustible y un aumento fijo (decreto, acuerdo), y te dice cuánto cobrar ahora, con el detalle de cuánto aporta cada costo.' },
            { kind: 'nuevo', text: 'Asistente: adjuntás el listado de remitos de combustible de la estación y carga todos los gastos juntos, con el auto y el chofer de cada uno. Los que ya estaban cargados (mismo remito, o mismo día e importe) se saltean solos.' },
            { kind: 'mejora', text: 'Facturar en ARCA: la actividad que viene elegida ahora es la 492190 (transporte automotor de pasajeros). Se puede cambiar como siempre.' }
        ]
    },
    {
        version: '2.10.6',
        date: '2026-11-20',
        title: 'OC al emitir en ARCA',
        changes: [
            { kind: 'correccion', text: 'Facturar en ARCA: la OC que se carga al facturar ahora queda guardada en el reporte. Antes salía bien en la factura pero el reporte quedaba sin OC y había que cargarla a mano.' }
        ]
    },
    {
        version: '2.10.5',
        date: '2026-11-14',
        title: 'Auditoría más clara',
        changes: [
            { kind: 'mejora', text: 'Auditoría: los cambios sobre varias filas a la vez dicen qué fueron y de qué servicio. Por ejemplo, al borrar tareas de un servicio: "Se borraron 2 del servicio #1520: Pedir OC, Mandar voucher".' },
            { kind: 'mejora', text: 'Auditoría: los módulos aparecen en castellano (Tarea, Pedido de respaldo, Vencimiento, etc.).' },
            { kind: 'mejora', text: 'Auditoría: ya no se repite el historial de estados; el cambio de estado se sigue viendo en la modificación del servicio o del reporte.' }
        ]
    },
    {
        version: '2.10.4',
        date: '2026-11-12',
        title: 'Auditoría con filtros y ingreso más cómodo',
        changes: [
            { kind: 'mejora', text: 'Registro de Auditoría: filtros por fechas, usuario (o "Sistema"), módulo, acción y número de registro. Busca en todo el historial, no sólo en lo último.' },
            { kind: 'correccion', text: 'La auditoría ya no se llena con un registro por minuto de "Sistema" sobre los respaldos: no se anotan los cambios que no tocaron nada.' },
            { kind: 'mejora', text: 'Ingreso: el navegador y el celular ofrecen guardar la contraseña y la completan solos, y el campo del correo trae el teclado con "@".' },
            { kind: 'mejora', text: 'Ingreso: se sacaron "Recordarme" y "¿Olvidaste tu contraseña?", que no hacían nada. Si te olvidás la contraseña, la cambia un administrador.' },
            { kind: 'mejora', text: 'Se quitaron las páginas de ejemplo que venían con la plantilla del sistema.' }
        ]
    },
    {
        version: '2.10.3',
        date: '2026-11-12',
        title: 'Facturar: neto y tipo de factura',
        changes: [
            { kind: 'mejora', text: 'Facturar: se ve el neto (sin IVA) de cada reporte y, debajo, el neto, el IVA y el total tal como salen en la factura.' },
            { kind: 'mejora', text: 'Facturar en ARCA: el comprobante se elige solo según el cliente y el total. Si es empresa del registro de FCE y llega al mínimo, queda elegida la FCE A.' },
            { kind: 'mejora', text: 'La opción de la FCE ahora dice "FCE A (Factura de Crédito Electrónica)" para encontrarla más fácil.' }
        ]
    },
    {
        version: '2.10.2',
        date: '2026-11-10',
        title: 'Revisión de seguridad',
        changes: [
            { kind: 'seguridad', text: 'Se cerraron varios caminos por los que se podían saltear permisos o reglas del sistema. Ninguno se usó; los encontró una revisión de seguridad completa.' },
            { kind: 'importante', text: 'Contraseña equivocada: ya no se bloquea la cuenta ni llega el correo de desbloqueo. Después de 5 intentos fallidos hay que esperar 15 minutos, y eso frena sólo a esa conexión: quien pruebe contraseñas con tu correo desde otro lado no te deja afuera ni te corta la sesión.' },
            { kind: 'mejora', text: 'Guardar un servicio que ya se le pagó al chofer (por ejemplo, para cambiar la tarifa del cliente) no toca sus gastos ni lo que se le pagó. Lo que no se puede es cambiar o quitar un gasto que ya se pagó en la liquidación: el sistema lo avisa.' },
            { kind: 'mejora', text: 'Un servicio facturado o que está en una liquidación no se puede borrar. Si hay que sacarlo: la factura se anula con nota de crédito, o el servicio se quita primero de la liquidación.' },
            { kind: 'mejora', text: 'Liquidaciones: un viaje, adelanto o gasto que ya está en otra liquidación no se puede sumar a una nueva, y "Registrar Pago" dos veces seguidas ya no duplica el saldo negativo. Al editar una liquidación, los gastos sueltos que se le habían agregado ya no se pierden.' },
            { kind: 'correccion', text: 'Los mensajes de error de las liquidaciones y del inicio de sesión ahora dicen qué pasó, en vez de un error genérico.' }
        ]
    },
    {
        version: '2.10.1',
        date: '2026-11-06',
        title: 'Tarifa en los servicios que carga el asistente',
        changes: [
            { kind: 'correccion', text: 'El asistente creaba los servicios sin tarifa, con los precios en cero (pasó con los de KCC). Ahora elige la tarifa del último viaje parecido de ese cliente, según el tipo de día: los domingos la de domingo, el resto de los días la común. La aplica con los precios de hoy de esa tarifa.' },
            { kind: 'mejora', text: 'La tabla para cargar la semana de un cliente tiene una columna Tarifa para cambiarla antes de confirmar (por ejemplo, en un feriado). Si no encuentra ninguna, avisa "Sin tarifa" y el servicio queda en Creado.' }
        ]
    },
    {
        version: '2.10.0',
        date: '2026-11-06',
        title: 'Choques de horario y filtro por fechas',
        changes: [
            { kind: 'nuevo', text: 'Al cargar o editar un servicio, avisa si el chofer o el auto ya están en otro servicio que se pisa con ese horario, con el número, el cliente y el recorrido del otro. Es sólo un aviso: se puede guardar igual.' },
            { kind: 'nuevo', text: 'En la lista de servicios, los de hoy en adelante que chocan con otro se marcan con un ícono naranja al lado de la fecha.' },
            { kind: 'mejora', text: 'El filtro de la columna Inicio ahora es un calendario: un día, o dos días para un rango (los dos incluidos). Si el rango arranca antes del período cargado, el período se amplía solo.' },
            { kind: 'mejora', text: 'En Servicios Estancados del inicio se ve el número, la fecha y el reporte de cada servicio, y con la flecha se despliegan el chofer, el auto, la orden de compra, la factura, el total y los detalles, para saber de qué servicio se trata sin abrirlo.' },
            { kind: 'correccion', text: 'Ordenar por una columna en la vista Agrupado no hacía nada visible. Ahora los reportes se ordenan según sus servicios: por ejemplo, por Inicio queda arriba el reporte con el servicio más nuevo.' }
        ]
    },
    {
        version: '2.9.1',
        date: '2026-11-05',
        title: 'Aviso de migraciones pendientes',
        changes: [
            { kind: 'nuevo', text: 'Estado del sistema avisa en rojo si después de una subida falta correr una migración en la base, o si las pantallas y el servidor quedaron en versiones distintas, y dice qué hacer.' },
            { kind: 'nuevo', text: 'Nueva dirección /api/health para el monitoreo externo (UptimeRobot): avisa si la base no responde o falta una migración, no sólo si el servidor está apagado.' },
            { kind: 'correccion', text: 'Si una parte de Estado del sistema no se puede leer, el resto de la pantalla se sigue mostrando.' },
            { kind: 'nuevo', text: 'La web pública tiene descripción para Google y para cuando se comparte el enlace (WhatsApp, LinkedIn), y le indica a Google que no muestre las pantallas internas del sistema.' }
        ]
    },
    {
        version: '2.9.0',
        date: '2026-11-05',
        title: 'Estado del sistema más completo',
        changes: [
            { kind: 'nuevo', text: 'Estado del sistema muestra los servicios externos en un solo lugar: ARCA (si responde, cuándo vence el certificado, el último comprobante emitido y el último rechazo), Google Calendar, Sentry, el asistente y el correo de la web.' },
            { kind: 'nuevo', text: 'Archivos guardados: cuántos reportes, comprobantes y liquidaciones hay y si el último respaldo los llevó todos.' },
            { kind: 'nuevo', text: 'Base de datos: las tablas que más ocupan y cuánto creció la base cada mes.' },
            { kind: 'nuevo', text: 'Usuarios: quién está conectado ahora y cuándo usó el sistema cada uno por última vez.' },
            { kind: 'nuevo', text: '"Hacer un respaldo ahora": pide un respaldo al servidor, que se sube a Google Drive. No borra ningún respaldo anterior.' },
            { kind: 'correccion', text: 'Una factura hecha a mano y anulada con nota de crédito ahora sigue mostrando de qué reporte era y con qué nota se anuló.' },
            { kind: 'correccion', text: 'Estado del sistema y Seguridad muestran la IP real de cada inicio de sesión (antes salía siempre 10.0.1.1), y el límite de intentos de inicio de sesión vuelve a ser por persona y no uno para todos.' }
        ]
    },
    {
        version: '2.8.1',
        date: '2026-11-05',
        title: 'Corrección en notas de facturas hechas a mano',
        changes: [
            { kind: 'correccion', text: 'Emitir desde el sistema una nota de crédito o débito de una factura hecha a mano en ARCA daba el error 10035 (faltaba el vencimiento del pago). Ya se emite bien.' }
        ]
    },
    {
        version: '2.8.0',
        date: '2026-11-05',
        title: 'Órdenes de compra y servicios facturados',
        changes: [
            { kind: 'importante', text: 'Un servicio facturado ya no cambia sus importes, su cliente ni su tipo de facturación (sí lo del chofer, las notas o los horarios). Si hay que corregirlo, se anula la factura con una nota de crédito. Así la factura y el servicio no quedan con montos distintos.' },
            { kind: 'nuevo', text: 'Facturas: al lado de cada reporte, el lápiz cambia su orden de compra y, en los clientes que piden OC, el "+" la agrega. El reporte muestra "OC" delante del número.' },
            { kind: 'nuevo', text: '"Marcar pagada" permite poner la fecha en que se cobró; si se deja vacía, queda la de hoy.' },
            { kind: 'nuevo', text: 'Notas de crédito y débito también para las facturas hechas a mano en ARCA: se pueden emitir desde el sistema (arma la nota con el cliente y los servicios de la factura) o registrar una que se hizo en "Comprobantes en línea", con su número, CAE y PDF. Si anula la factura entera, sus servicios vuelven a A Facturar.' },
            { kind: 'mejora', text: 'Las facturas de octubre y noviembre hechas en ARCA quedaron con su número y su CAE, y las OC que estaban escritas en el número de las facturas viejas pasaron a sus reportes.' },
            { kind: 'correccion', text: 'Cambiar sólo la OC de un reporte ya no vuelve a generar su PDF, y actualiza la OC de su factura.' }
        ]
    },
    {
        version: '2.7.0',
        date: '2026-11-01',
        title: 'Fichas de clientes y choferes, y mejoras al facturar',
        changes: [
            { kind: 'nuevo', text: 'Cada cliente tiene su ficha (tocá su nombre en Clientes): resumen con sus números, datos, contactos y sus servicios y facturas del último año.' },
            { kind: 'nuevo', text: 'Contactos de cada cliente: las personas a las que se les escribe (ej. quién compra, quién paga), con cargo, teléfono, email y comentarios ("Recibe las facturas"). Botones para escribirles por WhatsApp o email.' },
            { kind: 'nuevo', text: 'Cada chofer tiene su ficha: viajes y ganancia del año, lo que falta liquidar y los adelantos sin descontar; sus vencimientos; y sus liquidaciones y adelantos.' },
            { kind: 'nuevo', text: 'Choferes: DNI, domicilio, fecha de nacimiento, contacto de emergencia y datos para pagarle (CBU o CVU, alias, banco y titular), con botón para copiar el CBU y el alias. Avisa si el CBU parece mal escrito.' },
            { kind: 'nuevo', text: 'Facturas: botón "Marcar pagada". Pasa a Pagado todos sus servicios en Pendiente Pago y actualiza sus reportes.' },
            { kind: 'nuevo', text: 'Facturas de un reporte: desde Servicios, el ícono de recibo abre todas las facturas y notas de ese reporte, también las anuladas. Y botón "Limpiar filtros".' },
            { kind: 'mejora', text: 'Facturar: si al cliente le falta el domicilio, se completa ahí mismo (o se trae de ARCA con el CUIT) y queda guardado en su ficha.' },
            { kind: 'mejora', text: 'La factura muestra Subtotal, Alícuota de IVA y Subtotal con IVA de cada fila, como las de ARCA. La fila dice "Honorarios por servicios según REP-… OC …": el "OC" se agrega solo aunque se escriba sólo el número.' },
            { kind: 'mejora', text: 'Formularios de cliente y chofer más claros, por secciones. En el celular, las listas de Clientes, Choferes, Autos y Facturas se ven como tarjetas, y aparece una pantalla de carga en vez de la pantalla en blanco.' },
            { kind: 'mejora', text: 'Al generar un reporte ya no se pide la OC: se carga al facturar (o editando el reporte si llega antes).' },
            { kind: 'correccion', text: 'Un servicio se ve como se guardó: si después cambia la condición frente al IVA del cliente, avisa y deja aplicar la nueva con un botón, en vez de cambiarla sola. Los servicios anteriores a octubre de clientes exentos quedan como se cobraron.' },
            { kind: 'correccion', text: 'Facturas: al filtrar por cliente o por reporte aparecen también las anuladas y sus notas de crédito.' },
            { kind: 'correccion', text: 'En el celular, deslizar hacia abajo con un formulario abierto ya no recarga la página; y en el calendario se ve la flecha del mes siguiente.' },
            { kind: 'correccion', text: 'Facturar: elegir el cliente ya no traba la pantalla.' }
        ]
    },
    {
        version: '2.6.0',
        date: '2026-10-30',
        title: 'Facturación con ARCA',
        changes: [
            { kind: 'importante', text: 'Facturar: ahora se emite directo en ARCA desde LECMA ("Emitir en ARCA"). ARCA da el número y el CAE, y se descarga la factura en PDF con el código QR. Si dos personas facturan a la vez, cada una recibe su número, sin repetir.' },
            { kind: 'nuevo', text: 'Pantalla "Facturas" en el menú: todas las facturas y notas en un lugar, con filtros por cliente, período, estado y número, CAE, OC o reporte. Cada fila se despliega con sus reportes y servicios, y el código del reporte abre su PDF. Desde ahí se factura, se descarga el PDF y se hacen notas.' },
            { kind: 'nuevo', text: 'La factura lleva una fila por reporte: "Honorarios por servicios según REP-…" con la OC del reporte, más un texto adicional opcional. Antes de emitir se ve cómo quedan las filas.' },
            { kind: 'nuevo', text: 'Factura A, Factura B y Factura de Crédito Electrónica (FCE). Notas de crédito (anular la factura entera o por un importe) y de débito desde el botón de nota al lado de la factura. Al anularla, sus servicios vuelven a "A Facturar".' },
            { kind: 'nuevo', text: 'Al emitir se elige la actividad de LECMA que se informa a ARCA (por defecto 523090, gestión y logística) y el vencimiento del pago (viene a 30 días o el plazo del cliente, y se puede cambiar).' },
            { kind: 'nuevo', text: 'Orden de compra por reporte: se carga al facturar o, si llega antes, editando el reporte. Los clientes con "Pide orden de compra" (como Sidersa) no se pueden facturar sin la OC de cada reporte.' },
            { kind: 'nuevo', text: 'Clientes: condición frente al IVA (Responsable Inscripto, Monotributo, Exento o Consumidor Final). A los exentos y consumidores finales se les hace Factura B, con el mismo precio y el IVA incluido sin discriminar, también en el reporte.' },
            { kind: 'nuevo', text: 'Clientes: botón "Buscar en ARCA" al lado del CUIT, que trae razón social, domicilio y condición frente al IVA para revisar y guardar. Nuevo campo "Razón social": es la que sale en la factura.' },
            { kind: 'nuevo', text: 'Clientes: opción "Empresa del registro de FCE". Si el total llega al monto mínimo de ARCA, el sistema pide FCE en lugar de Factura A.' },
            { kind: 'mejora', text: 'Avisos al facturar: si la condición frente al IVA del cliente no coincide con la de ARCA, si hay fletes con IVA al 10,5% o si le falta el domicilio (obligatorio para emitir).' },
            { kind: 'mejora', text: 'Las facturas hechas a mano en ARCA se siguen pudiendo registrar ("Registrar una hecha a mano"), con tipo, punto de venta, número, CAE y el PDF de ARCA adjunto para descargarlo desde el sistema. Las de LECMA de octubre quedaron con sus datos de ARCA; las anteriores, a título personal, se mantienen como se cargaron.' },
            { kind: 'correccion', text: 'Facturar: aparecen también los reportes que quedaron en "A Facturar" (antes sólo los "Generados", y algunos no se encontraban). Si los servicios seleccionados son de un solo cliente, ya viene elegido.' },
            { kind: 'mejora', text: 'Clientes: varias cuentas de un mismo cliente (como Sidersa Corporativo, Proveedores y Acería) pueden tener el mismo CUIT.' },
            { kind: 'mejora', text: 'Asistente: conoce las facturas con sus datos de ARCA, la OC de cada reporte y la condición frente al IVA de cada cliente. Al buscar a qué servicio corresponde una orden de pago, también reconoce el número de OC.' }
        ]
    },
    {
        version: '2.5.0',
        date: '2026-10-28',
        title: 'Flete, manual en PDF y nombres en castellano',
        changes: [
            { kind: 'nuevo', text: 'Servicios: nuevo tipo "Flete" para traslados de carga. Se cobra por km y horas como un servicio común, y aparece en los filtros, las estadísticas, las liquidaciones y el asistente.' },
            { kind: 'nuevo', text: 'Manual de usuario: botón "Descargar PDF" para guardarlo completo y leerlo sin conexión o compartirlo.' },
            { kind: 'correccion', text: 'Estados y tipos se ven con su nombre en castellano en todo el sistema: liquidaciones, gastos, auditoría, buscador, estadísticas y mensajes de error ya no muestran nombres internos como "PROCESSED" o "STRIX".' }
        ]
    },
    {
        version: '2.4.3',
        date: '2026-10-27',
        title: 'Orden de las novedades e historial del sistema',
        changes: [
            { kind: 'mejora', text: 'Novedades: cada tarjeta muestra el número de la última versión, y adentro las actualizaciones van de la más nueva a la más vieja.' },
            { kind: 'correccion', text: 'Estado del sistema: el historial de 24 horas aparecía casi vacío después de cada actualización del sistema. Ahora muestra lo guardado hora por hora más la hora en curso.' },
            { kind: 'mejora', text: 'Estado del sistema: en el historial de 7 días el eje marca el comienzo de cada día, y al pasar el mouse se ve el día y la hora. Las horas sin datos quedan vacías en lugar de en cero.' }
        ]
    },
    {
        version: '2.4.2',
        date: '2026-10-27',
        title: 'Agenda con horario y calendario de cada chofer',
        changes: [
            { kind: 'mejora', text: 'Agenda: al cargar algo se elige "Con horario" (un día, de tal hora a tal hora; arranca con 1 hora de duración), "Todo el día" o "Varios días". Si cambiás la hora de inicio, la de fin se corre sola.' },
            { kind: 'nuevo', text: 'Calendario de cada chofer: en su ficha se pega el ID de un calendario de Google y el sistema le copia ahí sus servicios (con detalles y notas, sin importes) y sus días no disponibles. Así cada chofer ve sólo lo suyo en el celular.' },
            { kind: 'mejora', text: 'Novedades: las actualizaciones chicas (como 2.4.1 y 2.4.2) se muestran dentro de su versión, en una sola tarjeta.' }
        ]
    },
    {
        version: '2.4.1',
        date: '2026-10-27',
        title: 'Arreglo de la copia a Google Calendar',
        changes: [
            { kind: 'correccion', text: 'Google Calendar: algunos vencimientos, servicios y entradas de la agenda no se copiaban (los de número más bajo). Ya se copian todos.' },
            { kind: 'mejora', text: 'Google Calendar: si un evento no se puede copiar, los demás se copian igual, y Estado del sistema muestra cuántos fallaron.' }
        ]
    },
    {
        version: '2.4.0',
        date: '2026-10-27',
        title: 'Agenda de autos y choferes y Google Calendar',
        changes: [
            { kind: 'nuevo', text: 'Agenda: se carga cuándo un auto está en taller, service o VTV, cuándo un chofer no puede trabajar y cualquier otro evento. Todo aparece en el calendario de servicios, con borde punteado.' },
            { kind: 'nuevo', text: 'Al cargar o editar un servicio, si el auto o el chofer no están disponibles en ese horario (o tienen el seguro, la VTV o el carnet vencidos), aparece un aviso. Es sólo un aviso: se puede guardar igual.' },
            { kind: 'nuevo', text: 'Al cargar un taller o un día en que un chofer no puede, si ya hay servicios con ese auto o chofer en esas fechas, el sistema los muestra para revisarlos.' },
            { kind: 'nuevo', text: 'Services de los autos: se anota a qué km se hizo y a qué km toca el próximo, y la Agenda muestra cuántos km le faltan a cada auto según los viajes cargados.' },
            { kind: 'nuevo', text: 'Google Calendar: los servicios, la agenda y los vencimientos se copian solos a tres calendarios de Google de LECMA, para verlos desde el celular. Es sólo para mirar: todo se sigue cargando en LECMA.' },
            { kind: 'mejora', text: 'Asistente: al cruzar una orden de pago con los servicios, usa el número de factura que trae (por ejemplo 00001-00000003 = F003). Sirve cuando un cliente tiene varios viajes por el mismo importe.' }
        ]
    },
    {
        version: '2.3.0',
        date: '2026-10-27',
        title: 'Cargar la semana de un cliente desde una foto',
        changes: [
            { kind: 'nuevo', text: 'Asistente: le pasás la foto o planilla con los viajes de la semana de un cliente y arma todos los servicios juntos en una tabla, para confirmar con un solo botón.' },
            { kind: 'nuevo', text: 'El chofer, el auto y los km se completan según cómo se vienen cargando los viajes de ese cliente, y cada viaje dura 1 hora salvo que la planilla diga otra cosa. Si cambia el chofer habitual, el sistema lo propone solo, y en la tabla se puede cambiar el chofer de cada viaje o destildar los que no van.' },
            { kind: 'mejora', text: 'Los viajes que ya están cargados se marcan y no se duplican, aunque la planilla escriba los lugares distinto ("ROSARIO" y "Ros" cuentan como el mismo lugar).' },
            { kind: 'mejora', text: 'Los servicios cargados así quedan escritos siempre igual (por ejemplo, "Ros → KCC · Vivi · 14 hs"), para encontrarlos y filtrarlos fácil.' },
            { kind: 'mejora', text: 'Novedades: al abrir una versión, los cambios quedan separados del título y con márgenes parejos; en el celular, el tipo de cambio va arriba del texto.' },
            { kind: 'mejora', text: 'Manual de usuario: se lee una sección por vez, con botones para pasar a la anterior o la siguiente (o "Todo el manual" de corrido), y cada subtema aparece plegado para abrir sólo lo que necesitás. Al buscar, se abren solos los subtemas que hablan de lo buscado. Lo mismo en el panel de ayuda (?).' },
            { kind: 'correccion', text: 'Asistente: a veces no podía hacer consultas de datos ("no se pudo conectar") hasta que se reiniciaba el sistema. Ya no pasa.' },
            { kind: 'mejora', text: 'Asistente: cuando algo falla, le avisa al usuario en palabras simples que quedó registrado, sin mostrarle detalles técnicos; el detalle completo queda en Preguntas sin responder para los administradores.' }
        ]
    },
    {
        version: '2.2.0',
        date: '2026-10-27',
        title: 'Ayuda en cada pantalla, historial del sistema y control de ingresos',
        changes: [
            { kind: 'nuevo', text: 'Ayuda en cada pantalla: el botón con el signo de pregunta (?) de la barra de arriba muestra la parte del manual que explica la pantalla en la que estás, con un buscador para el resto. Lo tienen todos los usuarios.' },
            { kind: 'nuevo', text: 'El asistente responde dudas sobre cómo usar el sistema ("¿cómo corrijo el número de una factura?") con los pasos del manual, según el rol de cada uno.' },
            { kind: 'nuevo', text: 'Estado del sistema (sólo administradores): historial de pedidos, tiempos de respuesta y uso del servidor de 24 horas, 7, 30 o 90 días.' },
            { kind: 'nuevo', text: 'Estado del sistema: control de los respaldos de la base de datos, con aviso si el último está atrasado o salió incompleto.' },
            { kind: 'seguridad', text: 'Estado del sistema: panel de ingresos con los intentos fallidos, usuarios bloqueados, las IPs y cuentas con más fallos y los ingresos desde un lugar nuevo.' },
            { kind: 'mejora', text: 'Novedades: la versión actual aparece abierta y las anteriores resumidas; se puede buscar un tema en todas las versiones y filtrar por tipo de cambio.' },
            { kind: 'mejora', text: 'Manual de usuario: índice para saltar a cada sección y un buscador que muestra sólo las secciones que hablan de lo que buscás.' },
            { kind: 'mejora', text: 'Estado del sistema (sólo administradores): la lista de errores se puede buscar, filtrar, ordenar y paginar, y tiene un acceso directo a Sentry.' },
            { kind: 'correccion', text: 'El límite de intentos de inicio de sesión se contaba para todo el equipo junto: si entre todos se sumaban muchos ingresos en pocos minutos, nadie podía entrar. Ahora se cuenta para cada persona por separado.' }
        ]
    },
    {
        version: '2.1.0',
        date: '2026-10-27',
        title: 'Estado del sistema y aviso de errores',
        changes: [
            { kind: 'nuevo', text: 'Estado del sistema (sólo administradores): una pantalla con la salud del sistema, el uso del servidor (CPU, memoria y disco), la base de datos, los pedidos y errores de las últimas 24 horas, el costo del asistente y los errores abiertos.' },
            { kind: 'nuevo', text: 'Aviso de errores: cuando algo falla, queda registrado automáticamente con la pantalla y el momento en que ocurrió, para poder corregirlo sin que nadie tenga que reportarlo.' }
        ]
    },
    {
        version: '2.0.0',
        date: '2026-10-26',
        title: 'Asistente de IA renovado, historial de estados y más controles',
        changes: [
            { kind: 'importante', text: 'Los servicios nuevos arrancan con IVA 10,5% en el formulario. Si corresponde 21%, cambialo antes de guardar.' },
            { kind: 'importante', text: 'Cada servicio puede tener un solo chofer. Si un viaje lo hicieron dos, cargá un servicio para cada uno.' },
            { kind: 'importante', text: '"General", "Pagados" y "Cancelados" muestran los últimos 3 meses. Para ver servicios anteriores, elegí "Todo" en el selector de período.' },
            { kind: 'importante', text: 'El Analista ahora está dentro del Asistente: hay un solo chat de IA.' },
            { kind: 'nuevo', text: 'Asistente de IA renovado: responde cualquier consulta sobre servicios, gastos, cobranzas y estadísticas, muestra tablas descargables en Excel y gráficos, y recuerda la conversación.' },
            { kind: 'nuevo', text: 'Órdenes de compra: adjuntá una o varias al asistente y te dice a qué servicio corresponde cada una y por qué.' },
            { kind: 'nuevo', text: 'El asistente puede crear y editar servicios y cambiarles el estado. Siempre te muestra la propuesta y nada cambia hasta que tocás "Confirmar".' },
            { kind: 'nuevo', text: 'Historial del servicio (sólo administradores): el ícono de reloj muestra todo lo que le pasó a un servicio (alta, cada dato modificado con su valor anterior y nuevo, cambios de chofer, gastos y estados) con fecha y usuario.' },
            { kind: 'nuevo', text: 'Historial del reporte (sólo administradores): el ícono de reloj en la cabecera del reporte muestra los cambios de estado del reporte y de todos sus servicios.' },
            { kind: 'nuevo', text: 'Novedades y ayuda (administradores y dirección): esta sección, con el manual de usuario y lo que trae cada versión.' },
            { kind: 'nuevo', text: 'Estadísticas: la evolución mensual muestra también el neto sin IVA, y hay un gráfico de servicios por tipo.' },
            { kind: 'mejora', text: 'El estado de cada reporte se calcula a partir de sus servicios: pagar un servicio no paga el reporte hasta que estén todos pagados.' },
            { kind: 'mejora', text: 'Los botones "Pendiente Pago" y "Pagado" del reporte aparecen según el estado real del reporte.' },
            { kind: 'mejora', text: 'Los mensajes de error explican el motivo (por ejemplo, qué paso del flujo corresponde) en lugar de un aviso genérico.' },
            { kind: 'correccion', text: 'Algunos usuarios no podían marcar como "Pagado" un reporte ya facturado.' },
            { kind: 'correccion', text: 'Al facturar, los servicios cancelados ya no se suman al total ni vuelven a quedar activos.' },
            { kind: 'correccion', text: 'Armar un reporte ya no puede hacer retroceder servicios pagados ni mezclar servicios de otro cliente o de otro reporte.' },
            { kind: 'correccion', text: 'No se puede facturar dos veces el mismo servicio.' },
            { kind: 'seguridad', text: 'Los PDF de reportes y liquidaciones y los comprobantes sólo se abren con la sesión iniciada. Los links viejos a reportes ya no funcionan sin entrar al sistema.' },
            { kind: 'seguridad', text: 'Se cerraron accesos al servidor que no requerían usuario y contraseña.' }
        ]
    }
];

export const CURRENT_RELEASE = RELEASES[0];
