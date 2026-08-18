export default function handler(req,res){
 const id=String(req.query?.id||"");
 if(!id)return res.status(400).json({ok:false,error:"Telegram user id required"});
 res.status(200).json({ok:true,userId:id});
}