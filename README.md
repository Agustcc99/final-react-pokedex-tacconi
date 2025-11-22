Explicacion de las carpetas y sus archivos.

###### src/context/ — Lógica global de autenticación

El contexto de autenticación contiene toda la lógica necesaria para manejar:

Token del usuario

Datos del usuario autenticado

Inicio y cierre de sesión

Persistencia en localStorage

Distribución del estado a todos los componentes de la app

Esta capa permite tener un sistema de login y que las vistas protegidas funcionen correctamente.

### 🔹 AuthContext.jsx

Es la caja donde se guarda la información global del sistema de autenticación.

Permite compartir el estado de login entre cualquier componente sin necesidad de props.

Define el contexto que será llenado por AuthProvider.

Los componentes pueden acceder usando el hook personalizado useAuth.

### 🔹 AuthProvider.jsx
Es el corazón del sistema de autenticación.
Su función es administrar toda la lógica que define si el usuario está logueado o no.

1. Lee el token desde localStorage

Permite que si el usuario refresca la página, su sesión siga activa.

2. Lee y guarda los datos del usuario

De la misma manera, persiste los datos del perfil.

3. Función iniciarSesion()

Guarda token + datos en localStorage

Actualiza el estado interno de React

Permite que la app redirija al Dashboard

4. Función cerrarSesion()

Limpia localStorage

Limpia el estado global

Redirige automáticamente a Login (a través de tu ProtectedRoute)

5. Expone un objeto con todo el sistema:
{
  token,
  datosUsuario,
  iniciarSesion,
  cerrarSesion,
  estaAutenticado: !!token,
  cargandoSesion
}

6. Envuelve toda la aplicación

###### src/services/ — Capa de comunicación con APIs
La carpeta services contiene toda la lógica encargada de comunicarse con APIs 
Separa las llamadas a la API del resto de la app
Evita repetir lógica en vistas o componentes
Facilita cambiar de API sin modificar toda la app
Mantiene un código modular y profesional

### 🔹 authServices.js

Servicio de autenticación que simula un backend real.

1. loginServicio(email, contraseña)

2. Simula una llamada a la API.

3. Valida un usuario de prueba → test@test.com / 123456

4. Devuelve token y datos del usuario.

5. Sirve para tu TP que necesita "autenticación", pero sin backend real.

### 🔹 apiServices.js
Servicio encargado de consumir datos reales desde PokeAPI

1. obtenerListaPokemon()
Devuelve una lista de pokemons con:

nombre - url con detalles

Para:
renderizar tarjetas - mostrar listados - aplicar filtros

2. obtenerPokemonPorNombre()
Sirve para:

buscar por nombre - mostrar detalles específicos- hacer fetch al seleccionar un Pokémon

###### src/hooks/ — Logica reutilizable

Encapsulan logica reutilizable y evitan repetir código en las vistas o componentes.

## 🔹 useAuth.js
Acceder facilmente al sistema de autenticación sin tener que importar useContext cada vez
Asegura que ningun componente use el contexto fuera del AuthProvider

## 🔹 useFetch.js
Hook reutilizable para manejar peticiones HTTP mediante fetch.  
Controla automáticamente:

- Estado "cargando"
- Manejo de errores
- Almacenamiento de los datos obtenidos
- Recarga manual a través de "recargar()"

## 🔹  useFiltros.js
Maneja TODO el sistema de filtros del Dashboard:

Búsqueda por texto
Filtro por tipo/categoría
Filtro por peso
Reset completo de filtros

##### src/components/ — Componentes reutilizables UI
Estos componentes se utilizan en varias vistas y forman parte clave de la UI del Dashboard

## 🔹 FilterPanel.jsx
FilterPanel es el panel de filtros del Dashboard, recibe los prps de UseFiltroso

- Select por tipo/categoría
- Inputs numéricos para peso mínimo y máximo
- Botón “Limpiar filtros”

## 🔹 RutaProtegida.jsx
Componente que protege las rutas privadas de la aplicaciom
Funciona junto al sistema de autenticación y verifica

- Si "cargandoSesion" está activo muestra “Cargando…”
- Si el usuario NO está autenticado redirige automáticamente al `/login`
- Si el usuario SÍ está autenticado renderiza el contenido protegido

## 🔹 SearchBar.jsx
Componente controlado que permite filtrar la lista por nombre.  
Recibe el texto actual y funciones para actualizarlo o limpiarlo
Cada pulsación del usuario actualiza el hook "useFiltros", que recalcula la lista mostrada en el Dashboard.

1. El usuario escribe handleChange onChange("pikachu")

2. Eso ejecuta setTextoBusqueda("pikachu") en useFiltros

3. useFiltros recalcula inmediatamente listaFiltrada

4. El Dashboard se actualiza

## 🔹 TarjetaPokemon.jsx
Componente tipo Card que muestra la información completa de un Pokemon
Obtiene los datos usando el hook "UseFetch" a partir de la URL del Pokemon
Muestra Imagen oficial del Pokémon

Altura, Peso, Tipos, Enlace directo a la API, Nombre capitalizado, Numero de la lista

##### src/views — Vistas principales del proyecto

## 🔹 DashboardView.jsx
Vista principal protegida de la app.
Es el punto central donde se combinan:
- Consumo de API (PokeAPI)
- Uso de "useFetch"
- Lógica de filtrado con "useFiltros"
- Tarjetas dinámicas con "TarjetaPokemon"
- Sistema de búsqueda con "SearchBar"
- Panel avanzado de filtros ("FilterPanel")
- Logout usando "useAuth"

Es la pantalla más completa del proyecto porque integra TODOS los modulos.

## 🔹 LoginViews.jsx
Vista encargada del inicio de sesión del usuario.  
Incluye un formulario controlado, validaciones básicas, consumo del servicio de autenticación ("loginServicio") y manejo completo del flujo de login:
1. El usuario ingresa email y contraseña  
2. Se llama a "loginServicio()"  
3. Si las credenciales son correctas, se guardan los datos en:
   **AuthContext**  
   **localStorage**
4. El usuario es redirigido al Dashboard
5. Si falla, muestra un mensaje de error

##### App.jsx — Núcleo de rutas y estructura principal
es el núcleo de la aplicación React.
Define el sistema de navegación usando React Router DOM
Envuelve toda la aplicación en "<BrowserRouter>" y configura un "<header>" con enlaces de navegación mediante "<Link>"

<BrowserRouter> = Crea el sistema de rutas
<main> = Envuelve el contenido principal de la página

1. El sistema de navegación
2. Qur rutas existen
3. Que vista se muestra en cada ruta
4. Que rutas necesitan autenticación
5. La estructura principal (header + contenido)

<BrowserRouter>  router general
  <header>  menú / links
  <main>   contenido principal que cambia según la ruta
    <Routes>   define qué componente mostrar
  </main>
</BrowserRouter>

##### npm run dev
