export default function handler(req,res){
 const id=String(req.query?.id||"");
 const admin=String(process.env.ADMIN_ID||"");
 if(!admin)return res.status(500).json({ok:false,error:"ADMIN_ID is not configured"});
 res.status(200).json({ok:true,isAdmin:id===admin});
}