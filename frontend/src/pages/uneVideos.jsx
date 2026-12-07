import React from "react";
import Videos from "C:/Users/ass85/Documents/learning/ytb/frontend/src/pages/éléments/vidéos.jsx";
export default class UneVideo extends React.Component {
    constructor(props) {
      super(props);
    }

    async componentDidMount(){
      const searchParams = new URLSearchParams(window.location.search);
      const id = searchParams.get("id");
      const data=await fetch("http://localhost:5174/api/regarder?id="+id,{credentials: "include"})
      if(data)console.log("plus vue")
    }

    render() {
        console.log("le id")

        const searchParams = new URLSearchParams(window.location.search);
        const id = searchParams.get("id");
        console.log(id)

      return (
        <div>
          <h1 >Hi</h1>

          {<Videos  className="uneVideo" link={"uneVideoAct?id="+id}/>}

          
        </div>

      );
    }
  }
