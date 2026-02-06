const validateInputData = (schema)=>{
    return (req, res, next)=>{
        try{
            schema.parse(req.body);
            next();
        } catch(err){
            if (err){
                console.log(err);
                
                const errorMsg = err.message
                res.status(400).json({status: false, error: "Invalid data", details: errorMsg})
            } else {
                throw new ServerError("Internal Server Error")
            }

        }
    }
}
module.exports = validateInputData
