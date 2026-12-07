import React from "react";
import Videos from "C:/Users/ass85/Documents/learning/ytb/frontend/src/pages/éléments/vidéos.jsx";
export default class ARegarderPlusTard extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        anId:2
      }
    }
    async componentDidMount(){
      const data=await fetch("http://localhost:5173/api/playlistAct",{credentials: "include"})
      const data2=await data.json()
      console.log(data2)
      let theId;
      for(let i=0;i<data2.playlists.length;i++){
        if(data2.playlists[i].name=="plus tard"){
          theId=data2.playlists[i].id;
          console.log("anId:"+theId)
          break
        }
      }
      this.setState({anId:theId})
    }
    render() {
      console.log("anId render:"+ this.state.anId)
      return (
        <div>
          <h1 >Hi</h1>

          {<Videos className="allVideos" link={"unePlaylistAct?id="+this.state.anId}/>}

        </div>

      );
    }
  }