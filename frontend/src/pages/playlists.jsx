import React from "react";
import Playlist from "./éléments/playlist";
export default class Playlists extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        <div>
          <h1>Hi</h1>

          <Playlist className="allPlaylist" link="playlistAct"/>

          
        </div>
        
      );
    }
  }