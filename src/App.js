import "./App.css";
import React, { Component } from "react";
import Person from "./components/Person";

// Définition du composant principal App en tant que composant de classe
export default class App extends Component {
  constructor(props) {
    super(props);
    // Initialiser l'état : 'shows' détermine si le composant Person est affiché
    this.state = {
      shows: false,
    };
  }

  // La méthode render renvoie le JSX à afficher
  render() {
    return (
      <div className="App">
        <h1>React State Checkpoint</h1>

        {/* Rendu conditionnel : Si this.state.shows est vrai, afficher le composant Person, sinon null */}
        {this.state.shows ? <Person /> : null}

        {/* Bouton pour basculer l'état 'shows' entre vrai et faux */}
        <button onClick={() => this.setState({ shows: !this.state.shows })}>
          {this.state.shows ? "Hide" : "Show"}
        </button>
      </div>
    );
  }
}

/* 
// Functional component equivalent (commented out)
function App() {
  return (
    <div className="App">
      <h1>React State Checkpoint</h1>
    </div>
  );
} */

// export default App;
