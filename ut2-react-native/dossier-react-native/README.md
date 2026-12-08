# Dossier de React Native con Expo y Android Studio

### Práctica 1. Hola mundo
Creación del proyecto inicial con Expo y desarrollo de una pantalla básica utilizando `View` y `Text` centrados con Flexbox sobre fondo rosa.

![cap1](assets/img/cap1.png)

### Práctica 2. Contador con dos botones
Implemento un estado con `useState` para un contador con dos botones (`Button`) para incrementar y decrementar su valor dentro de un contenedor.

![cap2](assets/img/cap2.png)
![cap3](assets/img/cap3.png)

### Práctica 3. InicioScreen y estilos separados
Separo las pantallas en la carpeta `src/screens/` (`HolaMundoScreen.tsx` e `InicioScreen.tsx`) y extraigo todos los estilos mediante `StyleSheet.create()`.

![cap4](assets/img/cap4.png)

### Práctica 4. Tres cajas
Creo el componente `Caja.tsx` en TypeScript y renderizo tres cajas de 100×100 dentro de un contenedor con `flex: 1`.

![cap5](assets/img/cap5.png)

### Práctica 5. Modificar flex dinámicamente
Uso los estados independientes para modificar la propiedad `flex` de cada caja con botones de incremento y decremento, repartiendo el espacio disponible en la pantalla.

![cap6](assets/img/cap6.png)

### Práctica 6. Sustituir los botones
Sustituyo los botones por `TouchableHighlight` (mostrando una alerta al incrementar) y `TouchableOpacity` (al decrementar) para mejorar el aspecto visual.

![cap7](assets/img/cap7.png)

### Práctica 7. Nombre y estilos personalizados
Amplío el componente de caja para recibir estilos externos mediante `StyleProp<ViewStyle>` y aplico bordes y esquinas personalizadas a las cajas.

![cap8](assets/img/cap8.png)

### Práctica 8. Círculos dinámicos
Genero círculos con colores RGB aleatorios y controles táctiles para alternar entre `flexWrap` (`wrap`/`nowrap`) y `flexDirection` (`row`/`column`).
Añado circulos:
![cap9](assets/img/cap9.png)
Con nowrap:
![cap10](assets/img/cap10.png)
En Column:
![cap11](assets/img/cap11.png)


### Práctica 9. Distribución, alineación e imágenes
Tengo control dinámico de `justifyContent` mediante un `TextInput` validado y de `alignItems` con botones, distribuyendo tres imágenes.

![cap12](assets/img/cap12.png)

### Práctica 9.1. Imagen aleatoria
Se eligen imagenes aleatorias locales definidas en una colección estática mediante `Math.random()` y se actualiza en pantalla usando `useState`.

![cap13](assets/img/cap13.png)
![cap14](assets/img/cap14.png)
![cap15](assets/img/cap15.png)

### Práctica 10. Calculadora
Desarrollo una calculadora funcional utilizando `SafeAreaView`, botones (`TeclaCalculadora.tsx`), distribución por filas con Flexbox y operaciones gestionadas mediante estados sin usar `eval()`.

![cap16](assets/img/cap16.png)

### Práctica 11. Hook personalizado para la calculadora
Extraigo las variables y toda la lógica de la calculadora a un hook (`src/hooks/useCalculadora.ts`) y separo el funcionamiento interno de la interfaz gráfica y reutilizo `TeclaCalculadora.tsx`.

![cap17](assets/img/cap17.png)

### Práctica 12. Color aleatorio con confirmación
Creo una pantalla con un botón que selecciona un color aleatorio de un array y solicita confirmación mediante `Alert.alert()`. Si el usuario pulsa «Aceptar», se actualiza el estado del color de fondo y si cancela, se mantiene el anterior.

![cap18](assets/img/cap18.png)
![cap19](assets/img/cap19.png)

### Práctica 13. Introducir el color
Creo una pantalla en la que puedes escribir un color. Si el usuario pulsa «Aceptar» y el valor es válido (comprobado con `processColor()`), se actualiza el fondo de la pantalla; si cancela o el color no es válido, se mantiene el anterior.

![cap20](assets/img/cap20.png)
![cap21](assets/img/cap21.png)

### Práctica 14. Borde activado por Switch
Creo una pantalla con un control `Switch` y el indicador (`thumbColor`) es marrón cuando está desactivado y naranja cuando está activado. Al activarlo aparece un borde rojo alrededor de la pantalla, y al desactivarlo desaparece.

![cap22](assets/img/cap22.png)
![cap23](assets/img/cap23.png)

### Práctica 15. Completar el formulario
Creo un formulario controlado con `useState` para recoger el nombre, la edad, si está casado y si está jubilado, actualizo cada campo mediante la función `cambiarCampo`. Al pulsar «Enviar», se valida que el nombre no esté vacío y que la edad sea numérica antes de mostrar el resumen final en pantalla.

![cap24](assets/img/cap24.png)

### Práctica 16. Lista de productos
Creo una pantalla que utiliza `FlatList` para mostrar un listado de productos con su nombre, precio y stock, sin separadores entre elementos. Se emplea el índice (`index % 2`) en `renderItem` para alternar el color de fondo entre filas pares e impares, junto con una cabecera centrada y de mayor tamaño («Lista Productos»).

![cap25](assets/img/cap25.png)

### Práctica 17. Tarjetas para calcular el IMC
Creo el componente `CardPersona.tsx` con los campos de nombre, altura y peso para calcular automáticamente el IMC validando que no se divida entre cero. En la pantalla se gestiona una lista de identificadores con un botón «+» para añadir nuevas tarjetas y un botón en cada tarjeta para eliminarla mediante una función recibida por `props`.

![cap26](assets/img/cap26.png)

### Práctica 18. Diario de emociones
Creo el componente `DiarioEmocionesScreen.tsx` con un `TextInput`, un botón y un `FlatList` para mostrar el historial de entradas almacenadas en un estado de tipo array. Al guardar, registro la fecha y hora exacta con segundos (`toLocaleTimeString()`) y evalúo el texto con `.includes()` para asignar dinámicamente un icono sonriente (`:-)`), triste (`:-(`) o neutral.

![cap27](assets/img/cap27.png)

### Práctica 19. Insertar emoticonos en el texto
Creo la pantalla `InsertarEmoticonosScreen.tsx` con una barra superior de botones táctiles (`TouchableOpacity`) encima de un `TextInput` controlado. Al pulsar cada icono, concateno su secuencia de texto correspondiente al final del contenido actual utilizando la actualización funcional del estado `setTexto((actual) => actual + emoji)`.

![cap28](assets/img/cap28.png)

### Práctica 20. Primer Stack
Organizo las pantallas en la carpeta `src/app/stack/p20/` definiendo un navegador `Stack` en su propio `_layout.tsx` y manteniendo `src/app/index.tsx` intacto como índice general. Desde la pantalla principal (`index.tsx`) navego hacia `detalle.tsx` mediante el componente `<Link>` y regreso a la pantalla anterior utilizando `router.back()`.

![cap29](assets/img/cap29.png)
![cap30](assets/img/cap30.png)


### Práctica 21. Stack con tres pantallas
Configuro `Stack` en `src/app/stack/p21/` con tres pantallas (`index.tsx`, `segunda.tsx` y `tercera.tsx`). Utilizo `router.push()` para navegar entre ellas enviando el parámetro `userName` en el objeto `params`, el cual recupero y muestro en la tercera pantalla mediante el hook `useLocalSearchParams()`.

![cap31](assets/img/cap31.png)
![cap32](assets/img/cap32.png)
![cap33](assets/img/cap33.png)

### Práctica 22. Personalizar la cabecera
Personalizo la cabecera mediante `screenOptions` aplicando un color de fondo con `headerStyle`, el texto en blanco con `headerTintColor`, el título centrado con `headerTitleAlign: 'center'`, mi nombre como `title` y oculto la flecha de retroceso con `headerBackVisible: false`. Al navegar a la segunda pantalla con `router.push()` y volver atrás usando el gesto de navegación de Android, se comprueba que el retroceso nativo del sistema sigue funcionando con normalidad aunque el botón visual esté oculto.

![cap34](assets/img/cap34.png)
![cap35](assets/img/cap35.png)

### Práctica 23. Lista de tareas
Comparto el estado global entre ambas pantallas envolviendo el layout con un proveedor de `Context` (`TareasProvider`), generando identificadores únicos con `Date.now()` y manteniendo las tareas sincronizadas al navegar. Además, permito marcar tareas como completadas aplicando `textDecorationLine: 'line-through'` e iconos diferenciados, así como eliminarlas de la lista.

![cap36](assets/img/cap36.png)
![cap37](assets/img/cap37.png)

### Práctica 24. Drawer con tareas y «About»
Una opción del menú abre el listado y edición de tareas mediante `Stack`, mientras que la segunda muestra la pantalla `AboutScreen` con mis datos personales y del curso.

![cap38](assets/img/cap38.png)
![cap39](assets/img/cap39.png)

### Práctica 25. Personalización y orientación del Drawer
Configuro el Drawer con anchura 200, fondo personalizado y un contenido propio. Incluyo `DrawerItemList` para conservar los enlaces de navegación; si se sustituye el contenido predeterminado sin añadir ese componente ni enlaces propios, las opciones dejan de mostrarse. La orientación se comprueba girando el emulador; el menú mantiene su navegación y adapta la disposición al espacio disponible.

![cap40](assets/img/cap40.png)
![cap41](assets/img/cap41.png)
![cap42](assets/img/cap42.png)

### Práctica 26. Aplicación de mascotas
Creo un Drawer con una lista de mascotas. Al seleccionar una, navego a una ruta dinámica `[id].tsx` que muestra su ficha con nombre, tipo, edad y descripción.

![cap43](assets/img/cap43.png)
![cap44](assets/img/cap44.png)
![cap45](assets/img/cap45.png)

### Práctica 27. Tabs combinadas con Stack
Creo dos pestañas, Inicio y Perfil. La pestaña Inicio contiene su propio Stack: desde ella se abre una pantalla de detalle y se puede regresar sin perder las pestañas.

![cap46](assets/img/cap46.png)
![cap47](assets/img/cap47.png)

### Práctica 28. Aplicación Pokémon
Consulto PokeAPI con `fetch`, muestro una lista con imágenes y abro el detalle de cada Pokémon. La aplicación contempla carga, errores de conexión y una lista vacía.

![cap48](assets/img/cap48.png)
![cap49](assets/img/cap49.png)

### Práctica 29. Localización del dispositivo
Solicito el permiso de ubicación en primer plano y muestro latitud y longitud. Si se rechaza el permiso o falla la localización, aparece un mensaje.

![cap50](assets/img/cap50.png)
![cap51](assets/img/cap51.png)
![cap52](assets/img/cap52.png)

### Práctica 30. Historial de ubicaciones
Amplío la pantalla de localización para guardar latitud, longitud y timestamp en AsyncStorage. El botón Historial recupera todas las posiciones guardadas, que permanecen después de cerrar la aplicación.

![cap53](assets/img/cap53.png)

### Práctica 31. Contenido web y noticias
Muestro la web de BBC en una WebView y obtengo su RSS público (`https://feeds.bbci.co.uk/news/world/rss.xml`). Proceso los elementos XML para mostrar títulos; al seleccionar uno, abro su enlace en la WebView. Si el servidor RSS no responde, se muestra un mensaje.

![cap54](assets/img/cap54.png)
![cap55](assets/img/cap55.png)

### Práctica 32. Guardar personas
Creo la tabla `personas` en SQLite y un formulario que inserta nombres con `runAsync` y parámetros. La tabla se crea con `IF NOT EXISTS` para evitar duplicados.

![cap56](assets/img/cap56.png)

### Práctica 33. Recuperar personas
Consulto los registros con `getAllAsync` y los muestro con `FlatList`. La lista se actualiza al volver a la pantalla o al pulsar Actualizar.

![cap57](assets/img/cap57.png)

### Práctica 34. Tienda de productos
Creo la tabla de productos y un formulario para guardar nombre, precio, stock y estado descontinuado. La lista permite filtrar por nombre y rango de precio, y ordenar por nombre ascendente mediante un Switch.

![cap58](assets/img/cap58.png)
![cap59](assets/img/cap59.png)

### Práctica 35. Crear categorías
Añado una pestaña para registrar categorías en SQLite y consultar las ya guardadas. El nombre es único para evitar duplicados.

![cap60](assets/img/cap60.png)

### Práctica 36. Asignar categorías a productos
El formulario de producto permite elegir una categoría existente y guardar su identificador en `categoria_id`. Se mantienen los campos y filtros de la tienda.

![cap61](assets/img/cap61.png)

### Práctica 37. Mostrar las categorías
Añado una pestaña que consulta las categorías y sus productos relacionados mediante `LEFT JOIN` y los presenta en una `FlatList`.

![cap62](assets/img/cap62.png)

### Práctica 38. Propietarios y casas
Creo las tablas `propietarios`, `casas` y `propietarios_casas`. Las pestañas permiten registrar propietarios, casas y asociaciones, y consultar las casas de cada propietario.

![cap63](assets/img/cap63.png)
![cap67](assets/img/cap67.png)

### Práctica 39. Eliminar asociaciones
Añado la eliminación de una relación utilizando el identificador del propietario y la referencia catastral. Solo se borra la fila de `propietarios_casas`; no se eliminan propietarios ni casas.

![cap64](assets/img/cap64.png)
![cap65](assets/img/cap65.png)
![cap66](assets/img/cap66.png)

### Práctica 40. Guardado transaccional
Implemento `saveAtOnce(casas: Casa[])` con `withExclusiveTransactionAsync`. Incluyo un guardado correcto y una prueba con referencia duplicada para comprobar que se revierte la transacción completa.

![cap68](assets/img/cap68.png)