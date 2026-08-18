export default function handler(req,res){
 const id=String(req.query?.id||"");
 if(id!==String(process.env.ADMIN_ID||""))return res.status(403).json({ok:false,error:"Forbidden"});
 res.status(200).json({ok:true,users:0,todayEarned:0,pendingWithdrawals:0,revenue:0});
}