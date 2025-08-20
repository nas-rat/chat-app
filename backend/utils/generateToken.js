import jwt from 'jsonwebtoken';

const generateTokenAndSetCookie = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '15d'
    });

    res.cookie("jwt", token, {
        maxAge: 15 * 24 * 60 * 60 * 1000,
        httpOnly: true, //pervents xss attacks, cross site scripting
        sameSite: "strict", //CSRF attacks, cross site request forgery
        secure: process.env.NODE_ENV === "production" ? true : false
    })
};

export default generateTokenAndSetCookie;