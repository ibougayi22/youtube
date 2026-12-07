import React from "react";
import Videos from "C:/Users/ass85/Documents/learning/ytb/frontend/src/pages/éléments/vidéos.jsx";
export default class Historique extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <div>
          <h1>Hi</h1>

          {<Videos className="allVideos" link="historiqueAct"/>}

          
        </div>

      );
    }
  }