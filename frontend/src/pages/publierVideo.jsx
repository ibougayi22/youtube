import React from "react";
export default class PublierVideo extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <div>
          <h1>Hi</h1>
          <form action="http://localhost:5174/api/publierAct" method="post" enctype="multipart/form-data">
          <label htmlFor="video">video</label>
          <input type="file" name="video" id="video"  />
          <br />
          <label htmlFor="minia">minia</label>
          <input type="file" name="minia" id="minia" />
          <br />
          <label htmlFor="description">description</label>
          <input type="text" name="description" id="description" />
          <br />
          <label htmlFor="titre">titre</label>
          <input type="text" name="titre" id="titre" />
          <br />
          <button type="submit">envoyer</button>
          </form>
        </div>
        
      );
    }
  }