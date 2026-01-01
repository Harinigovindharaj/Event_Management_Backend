export const authorizeRoles = (...allowedRoles) => {
    return (req,res,next) => {
        console.log("Decoded user:", req.user);

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({
                msg: "Access Denied"
            });
        }
        next();
    }
}