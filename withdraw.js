export default function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({ok:false,error:"POST required"});
 res.status(501).json({ok:false,error:"Connect database + payout provider before enabling withdrawals"});
}