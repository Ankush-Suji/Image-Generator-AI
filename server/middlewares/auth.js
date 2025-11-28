import jwt from 'jsonwebtoken'

const userAuth = async(req, res, next)=>{

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (!req.body) {
            req.body = {};
        }

        if (tokenDecode.id) {
            req.body.userId = tokenDecode.id;
        } else {
            return res.json({ success: false, message: 'Not Authorized. Login Again' });
        }

        next();

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

export default userAuth;
