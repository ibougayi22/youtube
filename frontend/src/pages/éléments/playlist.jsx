import React from "react";
export default class Playlist extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        playlist:[]
      }
    }
    async componentDidMount(){
        const data=await fetch(`http://localhost:5174/api/${this.props.link}`,{credentials: "include"})
        const data2=await data.json()
        const data3=data2.playlists
        this.setState({playlist:data3})
    }
    /*render() {
      let liste
      let dispo="privée"
      console.log("la playlist")
      console.log(this.state.playlist)

      if(this.state.playlist[0]){
        console.log("on a une playlist")
        liste=this.state.playlist.map((obj)=>(
            <li id="onePlaylist">
              <p>{obj.nb_videos} videos</p>
              <p>{obj.name}</p>
              <img src={`http://localhost:5070/photos/${obj?.videos?.[0]?.miniature||"1739826180016-Capture d'Ã©cran 2025-02-01 110638.png"}`} controls width="300"/>
              <p>{dispo}</p>
              
              <a href={`http://localhost:5174/unePlaylist?id=${obj?.id || 10}`}>la playlist</a>

            </li>
        ))
      }
      else{
        liste=0
      }
      console.log(liste)

      return (
        <div className={this.props.className}>
          {liste}
        </div>
      );
    }*/
      render() {
        let liste = this.state.playlist.length > 0 ? (
          this.state.playlist.map((obj) => (
            <li id="onePlaylist" key={obj.id}>
              <img src={`http://localhost:5174/photos/${obj?.videos?.[0]?.miniature || "1739826247160-Capture d'Ã©cran 2024-03-05 132814.png"}`} />
              <p>{obj.nb_videos} vidéos</p>
              <p>{obj.name}</p>
              <a href={`http://localhost:5173/unePlaylist?id=${obj?.id || 10}`}>Voir la playlist</a>
            </li>
          ))
        ) : (
          <p>Aucune playlist disponible</p>
        );
      
        return <div className={this.props.className}>{liste}</div>;
      }
      
  }