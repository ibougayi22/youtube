import React from "react";
export default class Videos extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        vid:[]
      }
    }
    async componentDidMount(){
      console.log("the link")
      console.log("http://localhost:5174/api/"+this.props.link)
        const data=await fetch("http://localhost:5174/api/"+this.props.link, {credentials: "include"})
        const data2=await data.json()
        this.setState({vid:data2})
    }
  
    /*render() {
        console.log("les vidéos")
        console.log(this.state.vid.videos)
        const arr=this.state.vid.videos
        let lesVid;
        if(arr){
          console.log("the arr")
          console.log(arr)
          lesVid=arr.map((obj) => (


                <div className="one_video" >
                  <video  src={`http://localhost:5070/photos/${obj.chemin}`} controls poster={`http://localhost:5070/photos/${obj.miniature}` } ></video>
                  <div className="éléments_vid" >
                    <a href={"http://localhost:5174/uneVideo/?id="+obj.id}>{obj.titre}</a>
                    <p>{obj.nb_vues} vues</p>
                    <a href={"http://localhost:5174/uneVideo/?id="+obj.channel.id}>{obj?.channel?.channel_name || "1739827642523-Capture d'écran 2024-10-30 125825.png"}</a>
                    
                    <img src={`http://localhost:5070/photos/${obj?.channel?.channel_photo||"1739827642523-Capture d'écran 2024-10-30 125825.png"}`} controls width="30" />
        
                  </div>
                </div>



        ))
        }
        else{
          lesVid=1
        }
      return (
        <div className={this.props.className}>
          {lesVid}
        </div>
      );
    }*/
      render() {
        console.log("Les vidéos :", this.state.vid.videos);
      
        const arr = Array.isArray(this.state.vid.videos) ? this.state.vid.videos : [];
      
        const lesVid = arr.length > 0 ? (
          arr.map((obj, index) => (
            <div className="one_video" key={obj.id || index}>
              <video src={`http://localhost:5174/photos/${obj.chemin}`} controls poster={`http://localhost:5174/photos/${obj.miniature}`} />
              <div className="éléments_vid">
                <a href={`http://localhost:5173/uneVideo/?id=${obj.id}`}>{obj.titre}</a>
                <p>{obj.nb_vues} vues</p>
                <a href={`http://localhost:5173/uneChaine/?id=${obj.channel?.id|| obj.channel_id}`}>{obj?.channel?.channel_name || "Nom inconnu"}</a>
                {obj?.channel?.channel_photo && (
                  <img src={`http://localhost:5174/photos/${obj.channel.channel_photo}`} width="30" />
                )}
              </div>
            </div>
          ))
        ) : (
          <p>Aucune vidéo disponible</p>
        );
      
        return <div className={this.props.className}>{lesVid}</div>;
      }
      
  }