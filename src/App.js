import logo from './assets/images/logo.svg';
import './assets/css/App.css';
import PrimerComponente from './components/PrimerComponente'; // importamos el componente PrimerComponente para poder utilizarlo en este archivo

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Hola bienvenido a mi primer proyecto en React del 2026
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Aprende React
        </a>
      </header>
      <section className="componentes">
        <PrimerComponente /> 
      </section>
    </div>
  );
}

export default App;
