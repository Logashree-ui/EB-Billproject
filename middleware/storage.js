const sample=(req,res,next)=>{
    console.log("middleware called")
    next()
}

exports.module={sample}