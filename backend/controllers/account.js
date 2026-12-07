const { createClient } = require('@supabase/supabase-js');
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")


const SUPABASE_URL = "https://ocztscwphnfxaonsrxlu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hbKxV4UkcUevF6gvrV7nnA_jizeouD5"; // Remplace cette clé après révocation
console.log(SUPABASE_ANON_KEY)

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const createAccountAct=async (req,res)=>{try{
    const salt=await bcrypt.genSalt(10)
    console.log(req.body)
    const {name,email,password}=req.body;
    const cryptedPassword=await bcrypt.hash(password,salt)
    const {data,error}=await supabase
    .from("compte")
    .insert({name:name,password:cryptedPassword,mail:email,photo:req.file.filename})
    console.log(req.file)
    res.send("account creation successfull")

}catch(err){
    console.log(err)
    res.redirect("http://localhost:5174/createAccount")
}
}
const connectAct=async (req,res)=>{
    try {
        const {email,password}=req.body;
        const {data,error}=await supabase
        .from("compte")
        .select("*")
        .eq("mail",email)
        console.log(req.body)
        console.log(data)
        const mdpRight=await bcrypt.compare(password,data[0].password)
        console.log(mdpRight)
        if(mdpRight){
            const token = jwt.sign({ userId: data[0].id }, process.env.JWT_SECRET, {
                expiresIn: '1h',
            });
            res.cookie("token", token, {
                httpOnly: true,
                sameSite: "lax",
                secure: false
            });;
            res.send("well connected")
        }
        else{
            res.redirect("http://localhost:5174/connect")
        }

    } catch (err) {
        console.log(err)
        res.send("connection échoué, vérifiez vos informations")
    }
}
const disconnectAct=async (req,res)=>{
    try {
        res.clearCookie("token")
        console.log("successfully logout")
        console.log(req.cookies.token)
        res.send("successfully signed out")
    } catch (err) {
        console.log(err)
    }
}
const authAct=async (req,res,next)=>{
    try {
        const token=req.cookies.token;
        if(!token){
            res.send("you have to connect")
            return
        }
        const data=await jwt.verify(token,process.env.JWT_SECRET)
        console.log(data)
        req.userId=data.userId;
        console.log("data.userId "+data.userId)
        console.log("req.userId "+req.userId)
        const {data:data2,error}=await supabase
        .from("channel")
        .select("id")
        .eq("compte_id",data.userId)
        console.log(data2)
        if(data2[0]){
            req.channelId=data2[0].id        
        }

        next()

    } catch (err) {
        console.log(err)
        res.redirect("http://localhost:5174/accueil")
    }
}


module.exports={
    createAccountAct,
    connectAct,
    disconnectAct,
    authAct
}