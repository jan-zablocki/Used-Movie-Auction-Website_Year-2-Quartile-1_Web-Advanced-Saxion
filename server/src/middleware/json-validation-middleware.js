export const jsonValidation = (err, req, res, next)=>{
    if (err instanceof SyntaxError) {
        return res
            .status(400)
            .json({error:"Invalid JSON syntax"});
    } else {
        next();
    }
};

