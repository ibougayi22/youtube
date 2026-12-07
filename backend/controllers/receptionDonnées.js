const { createClient } = require('@supabase/supabase-js');
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt");
const { playlists } = require('../sendHtml');

const SUPABASE_URL = "https://ocztscwphnfxaonsrxlu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hbKxV4UkcUevF6gvrV7nnA_jizeouD5"; // Remplace cette clé après révocation

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const accueilAct=async (req,res)=>{
    try {
        const {data,error}=await supabase
        .from("videos")
        .select("titre,miniature,nb_vues,channel(channel_name,channel_photo),chemin,channel_id,id")
        if(data[0]){
            const data2={videos:data}
            console.log(data2)
            res.send(data2)}
        if(error){
            console.log(error)
            res.send(error)}
    } catch (error) {
        console.log(error)
        res.send(error)
    }

}
const historiqueAct=async(req,res)=>{
    try {
        console.log("channelId")
        console.log(req.channelId)
        const {data,error}=await supabase
        .from("video_viewer")
        .select("videos(*,channel(channel_name,channel_photo))")
        .eq("viewer_id",req.channelId)
        const data2={}
        data2.videos=[]
        for(let i=0;i<data.length;i++){
            data2.videos.push(data[i].videos)
        }
        console.log(data)
        res.send(data2)
    } catch (error) {
        console.log(error)
        res.send(error)
    }

}
const vousAct=async(req,res)=>{
    try {
        const tab={}
        const {data:data1,error:error1}=await supabase
        .from("channel")
        .select("*")
        .eq("id",req.channelId)
        console.log(data1)
        tab.channel=data1
        const {data:data2,error:error2}=await supabase
        .from("videos")
        .select("id,titre,miniature,nb_vues,channel(channel_name,id)")
        .eq("channel_id",req.channelId)
        console.log(data2)
        tab.videos=data2
        console.log("channel id")
        console.log(req.channelId)
        const {data:data3,error:error3}=await supabase
        .from("playlist")
        .select("*")
        .eq("chanel_id",req.channelId)
        tab.playlists=data3
        console.log(data3)
        console.log(tab)
        if(!tab.playlists){
            console.log("playlist 0")
            console.log(tab)
            res.send(tab)
            return
        }
        for(let i=0;i<tab.playlists.length;i++){
            const{data:data4,error:error4}=await supabase
            .from("playlist_video")
            .select("videos(*,channel(channel_name,channel_photo))")
            .eq("playlist_id",tab.playlists[i].id)
            console.log("the tab")
            console.log(tab.playlists[i])
            console.log("data4")
            console.log(data4)
            tab.playlists[i].videos=[]
            for(let j=0;j<data4.length;j++){
                tab.playlists[i].videos.push(data4[j].videos)
            }
        }
        console.log("the tab")
        console.log(tab)
        res.send(tab)
    } catch (error) {
        console.log(error)
        res.send(error)
    }

}
const playlistsAct=async(req,res)=>{
    try {
        const tab={}
        const {data:data3,error:error3}=await supabase
        .from("playlist")
        .select("*")
        .eq("chanel_id",req.channelId)
        console.log(data3)
        console.log(error3)
        tab.playlists=data3
        console.log(tab)
        for(let i=0;i<tab.playlists.length;i++){
            const { data: data4, error: error4 } = await supabase
            .from("playlist_video")
            .select("videos(*, channel(channel_name))") // Sélectionne toutes les colonnes de videos
            .eq("playlist_id", tab.playlists[i].id);
            console.log(error4)
            tab.playlists[i].videos=[]
            for(let j=0;j<data4.length;j++){
                tab.playlists[i].videos.push(data4[j].videos)
            }
        }
        console.log(tab)
        res.send(tab)
    } catch (error) {
        console.log(error)
        res.send(error)
    }

}
const unePlaylistAct=async(req,res)=>{
    try {
        console.log("the id: "+req.query.id)
        console.log("viddddddd")
        const{data,error}=await supabase
        .from("playlist")
        .select("*")
        .eq("id",req.query.id)
        console.log(data)
        const { data: data4, error: error4 } = await supabase
        .from("playlist_video")
        .select("videos(*, channel(channel_name,channel_photo))") // Sélectionne toutes les colonnes de videos
        .eq("playlist_id", data[0].id);
        data[0].videos=[]
        for(let i=0;i<data4.length;i++){
            data[0].videos.push(data4[i].videos)
        }
        console.log("viddddd")
        console.log(data[0])
        res.send(data[0])
    } catch (error) {
        console.log(error)
        res.send(error)
    }
}
const abonnementsAct=async(req,res)=>{
    try{
        const {data,error}=await supabase
        .from("abonnement_chaine")
        .select("abonnement_id")
        .eq("chaine_id",req.channelId)
        console.log(data)
        const tab=[]
        for(let i=0;i<data.length;i++){
            const{data:data2,error:error2}=await supabase
            .from("channel")
            .select("*")
            .eq("id",data[i].abonnement_id)
            console.log("the id man"+data2[0].id)
            const {data:data10,error:error10}= await supabase
            .from("videos")
            .select("*,channel(channel_name,channel_photo)")
            .eq("channel_id",data2[0].id)
            data2[0].videos=data10
            tab.push(data2[0])
        }
        console.log(tab)
        console.log(error)
        res.send(tab[0])
    }catch(error){
        console.log(error)
        res.send(error)
    }

}
const uneVideoAct=async(req,res)=>{
    try{
        const {data,error}=await supabase
        .from("videos")
        .select("*,channel(*)")
        .eq("id",req.query.id)
        console.log(data)

        if(error){
            console.log(error)
            res.send(error)
            return
        }
        const{data:data2,error:error2}=await supabase
        .from("commentaire")
        .select("*")
        .eq("video_id",data[0].id)
        const tab={}
        tab.videos=data
        if(error2){
            console.log(error2)
            res.send(error2)
            return
        }

        data[0].commentaires=data2
        res.send(tab)
        return
    }catch(err){
        console.log(err)
        res.send(err)
        return
    }
}
const uneChaineAct=async(req,res)=>{
    try{
        const tab={}
        const {data,error}=await supabase
        .from("channel")
        .select("*")
        .eq("id",req.query.id)
        console.log("the data")
        console.log(data[0].id)
        tab.channel=data
        const {data:data2,error:error2}=await supabase
        .from("videos")
        .select("*")
        .eq("channel_id",data[0].id)
        console.log("the data2")
        console.log(data2)
        tab.videos=data2
        const {data:data3,error:error3}=await supabase
        .from("playlist")
        .select("*")
        .eq("chanel_id",data[0].id)
        console.log("the data3")
        console.log(data3)
        tab.playlists=data3
        console.log(tab)
        res.send(tab)
    }catch(err){
        console.log(err)
        res.send(err)
    }
}
module.exports={
    accueilAct,
    historiqueAct,
    vousAct,
    playlistsAct,
    unePlaylistAct,
    abonnementsAct,
    uneVideoAct,
    uneChaineAct
}