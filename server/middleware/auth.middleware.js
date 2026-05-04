import jwt from "jsonwebtoken";

export const protectedRoute = async (req, res, next) => {
  try {
    let token;
    token = req.cookies.jwt;

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const currentUser = await User.findById(decoded.userId).select(
          "-password",
        );

        res.user = {
          id: currentUser._id,
          name: currentUser.name,
          email: currentUser.email,
        };

        next();
      } catch (error) {
        return res
          .status(403)
          .json({ message: "Unauthorized, current user not found" });
      }
    } else {
      return res.status(403).json({ message: "Unauthorized, token not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Unauthorized, server down" });
  }
};
