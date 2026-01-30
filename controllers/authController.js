import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import axios from "axios";
import Verification from "../models/verification.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import Twilio from "twilio";
import { log } from "console";

const { TWILIO_SERVICE_SID, TWILIO_AUTH_TOKEN, TWILIO_ACCOUNT_SID } =
  process.env;

const JWT = process.env.JWT_SECRET;
const APPID = process.env.ONESIGNAL_APP_ID;
const APIKEY = process.env.ONESIGNAL_REST_API_KEY;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const emailBodyPath = path.join(
  __dirname,
  "..",
  "public",
  "email",
  "verificationEmail.html",
);

const client = new Twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, {
  lazyLoading: true,
});

const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit code
};

const sendVerificationEmail = async (email, code) => {
  const oneSignalUrl = "https://api.onesignal.com/notifications";
  const imageUrl =
    "https://beefree-storage.onesignal.com/images/6fcdd41d-2769-4b44-81dc-d7fdb26c6fa4/play_store_512.png";

  try {
    let emailBody = await fs.readFile(emailBodyPath, "utf-8");
    emailBody = emailBody.replace("{{email}}", email);
    emailBody = emailBody.replace("{{imageUrl}}", imageUrl);
    emailBody = emailBody.replace("{{code}}", code);

    const data = {
      app_id: APPID,
      email_subject: "Email Verification Code",
      email_body: emailBody,
      include_email_tokens: [email],
    };
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      Authorization: `Basic ${APIKEY}`,
    };

    const response = await axios.post(oneSignalUrl, data, { headers });
    return response.status === 200 ? true : false;
  } catch (error) {
    console.log(error);
    return false;
  }
};

const signUpEmailVerify = async (req, res, next) => {
  const { email } = req.body;
  const code = generateVerificationCode();
  const codeExpiry = Date.now() + 10 * 60 * 1000;

  try {
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      if (!existingUser.password) {
        return next([
          403,
          "Account registered using Google, LogIn with Google",
        ]);
      }

      return next([403, "User already registered"]);
    }
    // Send verification email
    const emailSent = await sendVerificationEmail(email, code);
    if (!emailSent) {
      return next([403, "Error Sending Verification Email"]);
    }
    const verification = await Verification.findOneAndUpdate(
      { email },
      { emailVerifyCode: code, emailCodeExpiry: codeExpiry },
      {
        new: true, // returns the updated document
        upsert: true, // creates a new document if none exists
      },
    );
    if (!verification) console.log("Error Updating Verification");

    return res.status(200).json({
      msg: "Email Verification Code Sent!",
    });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};
const signUpEmail = async (req, res, next) => {
  try {
    const { email, password, code } = req.body;
    const verification = await Verification.findOne({ email: email });
    if (!verification) {
      return next([403, "Code Expired! Try Again"]);
    }
    const currentTime = Date.now();
    const verified =
      verification.emailVerifyCode == code &&
      verification.emailCodeExpiry > currentTime;
    // console.log("code verified", verified);
    if (!verified) {
      return next([403, "Incorrect Code! Try Again"]);
    }
    // save user after verification only
    const hashedPassword = await bcryptjs.hash(password, 8);
    let user = new User({
      email: email,
      password: hashedPassword,
      isEmailVerified: true,
    });
    user = await user.save();
    return res.status(200).json({ msg: "User Registered" });
  } catch (error) {
    console.log(error);
    return next([500, error.message]);
  }
};

const logInEmail = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return next([403, "User email not yet registered"]);
    }
    //? what if google registered email used?
    if (!user.password) {
      return next([403, "Invalid Email or Password, Try again"]);
    }

    const isPasswordMatched = await bcryptjs.compare(password, user.password);
    if (!isPasswordMatched) {
      return next([403, "Invalid Email or Password, Try again"]);
      // return res.status(403).json({ msg: "Invalid Email or Password, Try again" });
    }

    const token = jwt.sign({ id: user._id }, JWT, {
      expiresIn: "360 days",
    });

    delete user._doc.password;

    return res.status(200).json({
      msg: "User Logged In Successfully",
      user: user,
      token: token,
      provider: "email",
    });
  } catch (error) {
    // console.log(error.message);
    return next([500, error.message]);
  }
};

const logInAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return next([403, "User email not yet registered"]);
    }
    //? what if google registered email used?
    if (!user.password) {
      return next([403, "Invalid Email or Password, Try again"]);
    }

    if (user.type != "admin") {
      return next([403, "User does not have Admin Privilages"]);
    }

    const isPasswordMatched = await bcryptjs.compare(password, user.password);
    if (!isPasswordMatched) {
      return next([403, "Invalid Email or Password, Try again"]);
    }

    const token = jwt.sign({ id: user._id }, JWT, {
      expiresIn: "360 days",
    });

    delete user._doc.password;

    return res.status(200).json({
      msg: "User Logged In Successfully",
      user: user,
      token: token,
      provider: "email",
    });
  } catch (error) {
    // console.log(error.message);
    return next([500, error.message]);
  }
};

const logInGoogle = async (req, res, next) => {
  console.log("logInGoogle");
  try {
    const { email, name } = req.body;
    console.log(email);
    let user = await User.findOne({ email: email });
    if (user && user.password) {
      return next([403, "Account Not Registered with Google"]);
    }
    if (!user) {
      user = new User({ email, name, isEmailVerified: true });
      user = await user.save();
    }
    console.log(user);
    const token = jwt.sign({ id: user._id }, JWT, {
      expiresIn: "360 days",
    });

    return res.status(200).json({
      msg: "User Logged In Successfully",
      user: user,
      token: token,
      provider: "google",
    });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};

const getUser = async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return next([403, "Log In Expired"]);
  }
  console.log(user);
  if (user._doc.password) {
    delete user._doc.password;
    return res.json({
      msg: "User Details",
      user: user,
      token: req.token,
      provider: "email",
    });
  }

  // delete user._doc.password;
  return res.json({
    msg: "User Details",
    user: user,
    token: req.token,
    provider: "google",
  });
};
const getAdmin = async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return next([403, "Log In Expired"]);
  }
  console.log(user);
  if (user.type != "admin") {
    return next([403, "User does not have Admin Privilages"]);
  }

  delete user._doc.password;
  return res.json({
    msg: "User Details",
    user: user,
    token: req.token,
    provider: "email",
  });
};

const updateUser = async (req, res, next) => {
  try {
    const userId = req.userId;
    const updates = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true },
    );
    if (!updatedUser) {
      console.log("Not Found");

      return next([404, "User Not Found"]);
    }
    res.json({ msg: "User Updated Successfully" });
  } catch (error) {
    return next([500, error.message]);
  }
};
const sendPhoneOTP = async (req, res, next) => {
  try {
    const { countryCode, phone } = req.body;
    const sendOtpRes = await client.verify.v2
      .services(TWILIO_SERVICE_SID)
      .verifications.create({ to: `+${countryCode}${phone}`, channel: "sms" });

    console.log(sendOtpRes);
    if (!sendOtpRes) {
      return next([403, "Error Sending Phone OTP"]);
    }

    return res.json({ msg: "OTP sent Successfully" });
  } catch (error) {
    return next([500, error.message]);
  }
};
const verifyPhoneOTP = async (req, res, next) => {
  try {
    const userId = req.userId;
    const { countryCode, phone, otp } = req.body;
    const verifyOtpRes = await client.verify.v2
      .services(TWILIO_SERVICE_SID)
      .verificationChecks.create({ to: `+${countryCode}${phone}`, code: otp });
    // console.log(verifyOtpRes);
    if (
      verifyOtpRes["valid"] === false ||
      verifyOtpRes["status"] == "pending"
    ) {
      return next([403, "Incorrect OTP, Please Try Again"]);
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { countryCode, phone, isPhoneVerified: true },
      { new: true },
    );
    if (!updatedUser) {
      return next([404, "User Not Found"]);
    }
    return res.json({ msg: "Phone Number Verified Successfully" });
  } catch (error) {
    return next([500, error.message]);
  }
};

export {
  getUser,
  getAdmin,
  signUpEmailVerify,
  signUpEmail,
  logInEmail,
  logInGoogle,
  updateUser,
  sendPhoneOTP,
  verifyPhoneOTP,
  logInAdmin,
};
