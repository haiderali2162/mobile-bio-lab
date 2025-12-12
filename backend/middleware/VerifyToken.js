import jwt from 'jsonwebtoken';

export const verifyToken = async (req, res, next) => {
    try {
        // const token = req.headers['Authorization'].split(' ')[1];
        const authHeader = req.headers['authorization'];
        // console.log("inside verify token auth header", authHeader);
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized, unable to verify the token" });
        }
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        console.log(err);
    }
}