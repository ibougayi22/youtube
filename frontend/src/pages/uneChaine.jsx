import React from "react";
import Videos from "C:/Users/ass85/Documents/learning/ytb/frontend/src/pages/éléments/vidéos.jsx";
import Playlist from "./éléments/playlist";
import Channel from "./éléments/chaine";
export default class uneChaine extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
        console.log("le id")

        const searchParams = new URLSearchParams(window.location.search);
        const id = searchParams.get("id");
        console.log(id)
      return (
        <div>
          {<Channel className="uneChaine" link={"uneChaineAct?id="+id}/>}



          <h3>Hi</h3>

          {<Playlist className="allPlaylistC" link={"uneChaineAct?id="+id}/>}

          <h3>Hi</h3>
          {<Videos className ="allVideosC" link={"uneChaineAct?id="+id}/>}

          <h1>Hi</h1>
        </div>

      );
    }
  }