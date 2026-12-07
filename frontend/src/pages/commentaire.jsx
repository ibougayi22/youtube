import React from "react";
export default class Commentaire extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <form action="/api/commenter" method="post" >

          <label for="content">entrez le mot de passe</label>
          <input type="text" id="content" name="content" required/>
          <br />
          <button type="submit">envoyer</button>
        </form>
      );
    }
  }