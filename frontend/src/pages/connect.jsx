import React from "react";
export default class Connect extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <form action="http://localhost:5174/api/connectAct" method="post" >
          <label for="mail">entrez le mail</label>
          <input type="text" id="email" name="email" required/>
          <br />
          <label for="password">entrez le mot de passe</label>
          <input type="text" id="password" name="password" required/>
          <br />
          <button type="submit">envoyer</button>
        </form>
      );
    }
  }