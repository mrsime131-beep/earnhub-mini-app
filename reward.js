export default function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({ok:false,error:"POST required"});
 // Production: verify provider callback/signature here before crediting coins.
 res.status(501).json({ok:false,error:"Provider verification must be configured before real rewards are enabled"});
}