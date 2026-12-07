import React from "react";
import Videos from "C:/Users/ass85/Documents/learning/ytb/frontend/src/pages/éléments/vidéos.jsx";
import Playlist from "./éléments/playlist";
import Channel from "./éléments/chaine";
export default class Vous extends React.Component {
    constructor(props) {
      super(props);
    }
  
    render() {
      return (
        /*<div>
          <div className="entete"></div>
          {<Channel className="uneChaine" link="vousAct"/>}
          {<Playlist className="allPlaylistVous" link="vousAct"/>}
          {<Videos className ="allVideosVous" link="vousAct"/>}
        </div>*/
        <div>
        <div className="entete"></div>
        <div className="uneChaine">
          <Channel link="vousAct" />
        </div>
        <div className="allPlaylistVous">
          <Playlist link="vousAct" />
        </div>
        <div className="allVideosVous">
          <Videos link="vousAct" />
        </div>
      </div>

      );
    }
  }