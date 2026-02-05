import React from "react";
import { Component } from "react";
import imgProfil from "../images/badis.jpeg";

// Définition du composant Person qui affiche un profil utilisateur et un minuteur
export default class Person extends Component {
  constructor(props) {
    super(props);
    // Initialiser l'état avec un objet 'person' et un minuteur 'chrono'
    this.state = {
      person: {
        fullName: "Badis",
        bio: "THE BEST FULLSTACK DEV", // Biographie de l'utilisateur
        age: 22,
        city: "tunis",
        imgSrc: imgProfil, // Source de l'image de profil
        profession: "cuisinier",
      },
      chrono: 0, // Compteur du minuteur
    };
  }

  // Méthode du cycle de vie appelée après le montage du composant dans le DOM
  componentDidMount() {
    console.log("let's go !!!!! ");
    // Démarrer un intervalle qui incrémente l'état 'chrono' chaque seconde (1000ms)
    this.timer = setInterval(() => {
      this.setState({ chrono: this.state.chrono + 1 });
    }, 1000);

    // Définir componentWillUnmount pour effacer le minuteur lorsque le composant est démonté
    this.componentWillUnmount = () => {
      clearInterval(this.timer);
    };
  }

  // Rendre l'interface utilisateur du composant
  render() {
    console.log(this.state.chrono);
    return (
      <div>
        {/* Afficher les détails de la personne */}
        <h2>{this.state.person.fullName}</h2>
        <p>{this.state.person.bio}</p>

        {/* Afficher la valeur du minuteur */}
        <p>{this.state.chrono}</p>

        {/* Détails commentés */}
        {/* <p>{this.state.person.age}</p> */}
        {/* <p>{this.state.person.city}</p> */}
        {/* <p>{this.state.person.profession}</p> */}

        {/* Afficher l'image de profil */}
        <img
          src={this.state.person.imgSrc}
          alt="bio"
          style={{ width: "200px", borderRadius: "50%" }}
        />
      </div>
    );
  }
}
