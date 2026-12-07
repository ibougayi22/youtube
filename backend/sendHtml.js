const path = require("path");
const frontendPath=path.join(__dirname,"../frontend/dist")

const accueil=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const abonnements=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const historique=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const vous=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const playlists=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const unePlaylist=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const gererplaylist=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const aRegarderPlusTard=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const videoAimer=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const publierVideo=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const createAccount=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}
const connect=(req,res)=>{
    console.log("on se connecte")
    res.sendFile(path.join(frontendPath,"index.html"))
}
const gérer_chaine=(req,res)=>{
    res.sendFile(path.join(frontendPath,"index.html"))
}

module.exports={
    accueil,
    abonnements,
    historique,
    vous,
    playlists,
    unePlaylist,
    aRegarderPlusTard,
    videoAimer,
    publierVideo,
    createAccount,
    connect,
    gérer_chaine,
    gererplaylist
}