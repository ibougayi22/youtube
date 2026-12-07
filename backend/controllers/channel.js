const { createClient } = require('@supabase/supabase-js');
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")

const SUPABASE_URL = "https://ocztscwphnfxaonsrxlu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hbKxV4UkcUevF6gvrV7nnA_jizeouD5"; // Remplace cette clé après révocation

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const uploadVideo=async (req,res)=>{
    try {
        if(!req.channelId){
            res.send("create a channel at '/gerer-chaine'")
            return
        }
        console.log("les files")
        console.log(req.files)
        console.log("le body")
        console.log(req.body)
        console.log("on upload la vidéo")
        const {data,error}=await supabase
        .from("videos")
        .insert({channel_id:req.channelId,description:req.body.description,titre:req.body.titre,miniature:req.files.minia[0].filename,chemin:req.files.video[0].filename})
        const {data:data2,error:error2}=await supabase
        .from("channel")
        .select("nb_videos")
        .eq("id",req.channelId)
        console.log("the data 2")
        console.log(data2)
        console.log("channel_id"+req.channelId)
        const {data:data1,error:error1}=await supabase
        .from("channel")
        .update({nb_videos:data2[0].nb_videos+1})
        .eq("id",req.userId)
        
        
        console.log(data)
    
        res.send("video uploaded")
    } catch (error) {
        console.log(error)
    }

}
const gérer_chaineAct=async (req,res)=>{
    try{
        console.log("channelId: "+req.channelId)
        const{data: data1, error: error1}=await supabase
        .from("channel")
        .select("id")
        .eq("compte_id",req.userId)
        console.log(req.body)
        console.log("user id: "+req.userId)
        console.log(req.body.nomchaine)
        console.log(req.files.barrierechaine[0].filename)
        if(!data1[0]){
            console.log("zero")
            const{data,error}=await supabase
            .from("channel")
            .insert({compte_id:req.userId,channel_name:req.body.nomchaine,description:req.body.description,channel_barriére:req.files.barrierechaine[0].filename,channel_photo:req.files.photodeprofil[0].filename})
            const{data:data2,error:erro2}=await supabase
            .from("channel")
            .select("id")
            .eq("compte_id",req.userId)
            console.log("the data")
            console.log(data)
            console.log("Résultat de l'INSERT :", data, error);
            res.redirect("http://localhost:5174/vous")
            const{data:data1,error:error1}=await supabase
            .from("playlist")
            .insert({chanel_id:data2[0].id,disponibilité:false,name:"plus tard"})
            console.log("the data1")
            console.log(data1)
            console.log(error1)
            return
        }
        console.log("userId:"+req.userId)
        console.log("the data")
        console.log(data1)
        console.log("the req.file")
        console.log(req.files)
        if(data1){
            if(req.body.nomchaine){
                var{data,error}=await supabase
                .from("channel")
                .update({channel_name:req.body.nomchaine})
                .eq("id",data1[0].id)
            }
            if(req.body.description){
                var{data,error}=await supabase
                .from("channel")
                .update({description:req.body.description})
                .eq("id",data1[0].id)
            }
            if(req.files.barrierechaine[0]){
                var{data,error}=await supabase
                .from("channel")
                .update({channel_barriére:req.files.barrierechaine[0].filename})
                .eq("id",data1[0].id)
            }
            if(req.files.photodeprofil[0]){
                var{data,error}=await supabase
                .from("channel")
                .update({channel_photo:req.files.photodeprofil[0].filename})
                .eq("id",data1[0].id)
            }
            res.redirect("http://localhost:5174/vous")
    
        }
    }catch(err){
        console.log(err)
    }

}

const s_abonner=async (req,res)=>{
    try{
        if(req.query.id==req.channelId){
            res.send("vous ne pas vous abonnez à vous même")
            return
        }
        console.log("channel id")
        console.log(req.channelId)
        const{data:data3,error:error3}=await supabase
        .from("abonnement_chaine")
        .select("abonnement_id")
        .eq("chaine_id",req.channelId)
        console.log("data3")
        console.log(data3)
        for(let i=0;i<data3.length;i++){
            if(data3[i].abonnement_id==req.query.id){
                res.send("déjà abonné")
                return
            }
        }

        const {data,error}=await supabase
        .from("abonnement_chaine")
        .insert({abonnement_id:req.query.id,chaine_id:req.channelId})
        console.log(data)
        const{data:data2,error:error2}=await supabase
        .from("channel")
        .select("nb_abonnés")
        .eq("id",req.query.id)
        console.log(data2)
        const{data:data1,error:error1}=await supabase
        .from("channel")
        .update({nb_abonnés:data2[0].nb_abonnés+1})
        .eq("id",req.query.id)
        res.send("abonnés")
    }catch(err){
        console.log(err)
    }

}

const like=async(req,res)=>{
    try{
        const{data:data2,error:error2}=await supabase
        .from("videos")
        .select("likes")
        .eq("id",req.query.id)
        console.log("data2")
        console.log(data2)
        const{data,error}=await supabase
        .from("videos")
        .update({likes:data2[0].likes+1})
        .eq("id",req.query.id)
        res.send("vidéos liker")
    }catch(err){
        console.log(err)
    }

}
const dislike=async(req,res)=>{
    try{
        const{data:data2,error:error2}=await supabase
        .from("videos")
        .select("dislikes")
        .eq("id",req.query.id)  
        console.log("data2")
        console.log(data2)
        const{data,error}=await supabase
        .from("videos")
        .update({dislikes:data2[0].dislikes+1})
        .eq("id",req.query.id)    
        res.send("vidéo dislikée") 
    }catch(err){
        console.log(err)
    }

}

/*const commenter=async (req,res)=>{
    try{
        const {data,error}=await supabase
        .from("commentaire")
        .insert({commentaire_id:req.query.cid,contenu:req.body.content,video_id:req.query.vid,channel_id:req.channelId})
        console.log(data)
        res.send("commentaire ajouter")
    }catch(err){
        console.log(err)
    }

}*/
const gérer_playlist=async (req,res)=>{
    try{
        
        if(req.query.pid){
            console.log("cool")
            const{data,error}=await supabase
            .from("playlist_video")
            .insert({playlist_id:req.query.pid,video_id:req.query.vid})
            if(req.query.dispo){
                const{data,error}=await supabase
                .from("playlist")
                .update({disponibilité:true})
                .eq("id",req.query.pid)
            }
            const{data:data2,error:erro2}=await supabase
            .from("playlist")
            .select("nb_videos")
            .eq("id",req.query.pid)
            console.log("data2")
            console.log(data2)
            const{data:data1,error:error1}=await supabase
            .from("playlist")
            .update({nb_videos:data2[0].nb_videos+1})
            .eq("id",req.query.pid)
            console.log("data")
            console.log(data1)
            res.send("action playlist")
        }
        else{
            console.log("cool2")
            const{data,error}=await supabase
            .from("playlist")
            .insert({chanel_id:req.channelId,disponibilité:false,name:req.query.name})
            console.log("data3")
            console.log(data)
            console.log(error)
            res.send("action playlist")
        }
    }catch(err){
        console.log(err)
    }

}
const regarder=async(req,res)=>{
    try{
        const {data:data0,error:error0}=await supabase
        .from("video_viewer")
        .select("video_id")
        .eq("video_id",req.query.id)
        .eq("viewer_id",req.channelId)
        console.log(data0)
        const {data,error}=await supabase
        .from("video_viewer")
        .insert({video_id:req.query.id,viewer_id:req.channelId})
        const{data:data2,error:error2}=await supabase
        .from("videos")
        .select("nb_vues")
        .eq("id",req.query.id)
        console.log("data2")
        console.log(data2)
        const{data:data1,error:error1}=await supabase
        .from("videos")
        .update({nb_vues:data2[0].nb_vues+1})
        .eq("id",req.query.id)
        res.send("c'est bon")
    }catch(err){
        console.log(err)
    }

}
const commenter=async (req,res)=>{
    console.log(req.body.content)
    console.log(req.channelId)
    console.log(req.query.cid)
    console.log(req.query.vid)
    try{
        if(req.query.cid && req.query.vid){
            console.log("commentaire et videos")
            const{data,error}=await supabase
            .from("commentaire")
            .insert({contenu:req.body.content,video_id:req.query.vid,channel_id:req.channelId,commentaire_id:req.query.cid})
            
        }
        else if(req.query.vid){
            console.log("videos")
            const{data,error}=await supabase
            .from("commentaire")
            .insert({contenu:req.body.content,video_id:req.query.vid,channel_id:req.channelId})
            
        }
        else if(req.query.cid){
            console.log("commentaire")
            const{data,error}=await supabase
            .from("commentaire")
            .insert({contenu:req.body.content,channel_id:req.channelId,commentaire_id:req.query.cid})
            
        }
        else{
            console.log("rien")
            const{data,error}=await supabase
            .from("commentaire")
            .insert({contenu:req.body.content,channel_id:req.channelId})
            console.log(data)
            if(error){
                console.log(error)

            }
        }
        res.send("commentaire ajouté")
    }catch(err){
        console.log(err)
        res.send(err)
    }
}
module.exports={
    uploadVideo,
    gérer_chaineAct,
    s_abonner,
    like,
    dislike,
    regarder,
    gérer_playlist,
    commenter
}