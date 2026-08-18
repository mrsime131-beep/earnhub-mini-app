export function isAdmin(id){return Boolean(process.env.ADMIN_ID)&&String(id)===String(process.env.ADMIN_ID)}
export function requirePost(req,res){if(req.method!=="POST"){res.status(405).json({ok:false,error:"POST required"});return false}return true}
