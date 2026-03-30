   import './App.css'
   import ListaTarefas from './components/ListaTarefas'
import ModoEscuro from './components/ModoEscuro'
   import NomeUsuario from './components/NomeUsuario'

   function App() {
     return (
       <>
        <NomeUsuario />
       <ListaTarefas />
       <ModoEscuro/>
       </>
     )
   }
   export default App