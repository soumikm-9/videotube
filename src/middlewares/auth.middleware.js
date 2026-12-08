import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";

export const verifyJwt = asyncHandler(async (req, res, next) => {
  try {
    const accessToken =
      req.cookies.accessToken ||
      req.headers.authorization?.replace("Bearer ", "");

    if (!accessToken) {
      throw new apiError(401, "Unauthorized request");
    }

    const decodedToken = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_SECRET
    );

    const user = await User.findById(decodedToken._Id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new apiError(404, "Invalid access token");
    }

    req.user = user;
    next();
  } catch (error) {
    throw new apiError(401, "Unauthorized request");
  }
});
