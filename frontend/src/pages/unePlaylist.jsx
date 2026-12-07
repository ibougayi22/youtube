import React from "react";
import Videos from "./éléments/vidéos";

export default class UnePlaylist extends React.Component {
  constructor(props) {
    super(props);

  }


  render() {
    console.log("le id")

    const searchParams = new URLSearchParams(window.location.search);
    const id = searchParams.get("id");
    return (
      <div>

        <Videos className="allVideos" link={`unePlaylistAct?id=${id}`} />

        <h1>Hi</h1>
      </div>
    );
  }
}
