import React from "react";
export default class GererChaine extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <div>
          <h1>Hi</h1>
          <form action="http://localhost:5174/api/gererChaineAct" method="post" enctype="multipart/form-data">
          <label htmlFor="nomchaine">nom de la chaine</label>
          <input type="text" name="nomchaine" id="nomchaine"/>
          <br />
          <label htmlFor="description">description</label>
          <input type="text" name="description" id="description"/>
          <br />
          <label htmlFor="barrierechaine">barriére de la chaine</label>
          <input type="file" name="barrierechaine" id="barrierechaine"/>
          <br />
          <label htmlFor="photodeprofil">photo de profil</label>
          <input type="file" name="photodeprofil" id="photodeprofil" />
          <br />
          <button type="submit">envoyer</button>
          <br />
          </form>
        </div>
        
      );
    }
  }