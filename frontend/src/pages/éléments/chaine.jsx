import React from "react";
export default class Channel extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        channel:[]
      }
    }
    async componentDidMount(){
        const data=await fetch(`http://localhost:5174/api/${this.props.link}`,{credentials: "include"})
        const data2=await data.json()
        const data3=await data2.channel
        this.setState({channel:data3})
    }
    /*render() {
      let liste
      console.log("la chaine")
      console.log(this.state.channel)
      if(this.state.channel){
        console.log("on a une chaine")
        liste=this.state.channel.map((obj)=>(
          <div className="one_Chaine">
            <img src={`http://localhost:5070/photos/${obj.channel_barriére}`} className="barriere" controls width="300"/>
            <div className="info_chaine">
            <img src={`http://localhost:5070/photos/${obj.channel_photo}`} controls width="300"/>
            <p>{obj.channel_name}</p>
            <p>{obj.description}</p>
            
            <p>{obj.nb_abonnés+"abonnés"}</p>
            <p>{obj.nb_videos+"vidéos"}</p>
            </div>
          </div>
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
        let liste = this.state.channel.length > 0 ? (
          this.state.channel.map((obj) => (
            <div className="one_Chaine" key={obj.channel_id}>
              <img src={`http://localhost:5174/photos/${obj.channel_barriére}`} className="barriere" />
              <div className="info_chaine">
                <img src={`http://localhost:5174/photos/${obj.channel_photo}`} />
                <p>{obj.channel_name}</p>
                <p>{obj.description}</p>
                <p>{obj.nb_abonnés} abonnés</p>
                <p>{obj.nb_videos} vidéos</p>
              </div>
            </div>
          ))
        ) : (
          <p>Aucune chaîne disponible</p>
        );
      
        return <div className={this.props.className}>{liste}</div>;
      }
      
  }