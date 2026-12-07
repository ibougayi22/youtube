

// tes routes ici
const express=require("express")
const router=express.Router()
const multer=require("multer")
const {createAccountAct,connectAct,disconnectAct,authAct}=require("C:/Users/ass85/Documents/learning/ytb/backend/controllers/account.js")
const{uploadVideo,gérer_chaineAct,s_abonner,like,dislike,regarder,gérer_playlist,commenter}=require("C:/Users/ass85/Documents/learning/ytb/backend/controllers/channel.js")
const{accueilAct,historiqueAct,vousAct,playlistsAct,unePlaylistAct,abonnementsAct,uneVideoAct,uneChaineAct}=require("C:/Users/ass85/Documents/learning/ytb/backend/controllers/receptionDonnées.js")


const storage = multer. diskStorage ({ 
    destination : ( req, file, cb ) => { 
      cb ( null , "backend/photos" ); // Dossier de destination pour les fichiers téléchargés
     }, 
    filename : ( req, file, cb ) => { 
      cb ( null , Date . now () + '-' + file. originalname ); // Renommer le fichier pour inclure l'horodatage
     }, 
  });
const upload = multer ({ storage : storage });

//I/authentification et pages html

//routes actions compte
router.post("/createAccountAct",upload.single("photo"),createAccountAct)//front
router.post("/connectAct",connectAct)//front
router.get("/disconnectAct",authAct,disconnectAct)//front
//II/fonctionnalités
//1/routes actions vidéaste
router.post("/gererChaineAct",
  authAct,  
  upload.fields([
    { name: "barrierechaine", maxCount: 1 },
    { name: "photodeprofil", maxCount: 1 }
  ]),
  gérer_chaineAct
);//front
router.post("/publierAct",  authAct,  
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "minia", maxCount: 1 }
  ]),uploadVideo)//front
//2/fonctionnalités viewer
//routes actions viewer
router.get("/sabonner",authAct,s_abonner)//
router.get("/like",authAct,like)//
router.get("/dislike",authAct,dislike)//
router.get("/regarder",authAct,regarder)//front
router.get("/gererplaylist",authAct,gérer_playlist)//
router.post("/commenter",authAct,commenter)//

//routes réceptions données viewer
router.get("/accueilAct",authAct,accueilAct)//front
router.get("/historiqueAct",authAct,historiqueAct)//front
router.get("/vousAct",authAct,vousAct)//front
router.get("/playlistAct",authAct,playlistsAct)//front
router.get("/unePlaylistAct",authAct,unePlaylistAct)//front
router.get("/abonnementsAct",authAct,abonnementsAct)//front
router.get("/uneChaineAct",authAct,uneChaineAct)//front
router.get("/uneVideoAct",authAct,uneVideoAct)//front
//restants:recherches,vidéos aimer,file d'attente,les query react

module.exports=router;