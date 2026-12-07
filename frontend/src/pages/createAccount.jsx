import React from "react";
export default class CreateAccount extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <div>
          <h1>Hi</h1>
          <form action="http://localhost:5174/api/createAccountAct" method="post" enctype="multipart/form-data">
          <label htmlFor="photo">photo de profil</label>
          <input type="file" name="photo" id="photo" />
          <br />
          <label htmlFor="name">nom</label>
          <input type="text" name="name" id="name" />
          <br />
          <label htmlFor="email">email</label>
          <input type="text" name="email" id="email" />
          <br />
          <label htmlFor="password">mot de passe</label>
          <input type="text" name="password" id="password" />
          <br />
          <button type="submit">envoyer</button>
          </form>
        </div>

      );
    }
  }