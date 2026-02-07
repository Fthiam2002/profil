import React from "react";
import "./App.css";
import jonImg from "./images/jon.jpg";

class App extends React.Component {
  constructor(props) {
    super(props);
    // Initialisation de l'état
    this.state = {
      personne: {
        fullName: "Jon Snow",
        bio: "Fils bâtard de Winterfell, connu pour son courage.",
        imgSrc: jonImg,
        profession: "Garde de Nuit",
      },
      montre: false,   // état pour afficher ou non le profil
      temps: 0         // compteur de secondes depuis le montage
    };
  }

  // Cycle de vie après le montage
  componentDidMount() {
    // Démarrage de l'intervalle pour le compteur
    this.interval = setInterval(() => {
      this.setState(prevState => ({ temps: prevState.temps + 1 }));
    }, 1000);
  }

  // Nettoyage de l'intervalle avant démontage
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Méthode pour basculer l'affichage
  toggleShow = () => {
    this.setState(prevState => ({ montre: !prevState.montre }));
  };

  render() {
    const { personne, montre, temps } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", padding: "20px" }}>
        <h1>Profil de la Personne</h1>
        <button onClick={this.toggleShow}>
          {montre ? "Cacher Profil" : "Afficher Profil"}
        </button>

        {montre && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={personne.imgSrc}
              alt={personne.fullName}
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{personne.fullName}</h2>
            <p><strong>Bio:</strong> {personne.bio}</p>
            <p><strong>Profession:</strong> {personne.profession}</p>
          </div>
        )}

        <div style={{ marginTop: "20px", fontStyle: "italic" }}>
          Temps écoulé depuis le montage du composant : {temps} secondes
        </div>
      </div>
    );
  }
}

export default App;
