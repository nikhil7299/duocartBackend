import * as mongoose from "mongoose";

const verificationSchema = mongoose.Schema({
    email: {
        required: true,
        type: String,
        trim: true,
        unique: true,
        validate: {
            validator: (value) => {
                const re =
                    /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/i;
                return value.match(re);
            },
            message: "Please enter a valid email address",
        },
    },
    emailVerifyCode: {
        required: true,
        type: String,
        trim: true,
    },
    emailCodeExpiry: {
        required: true,
        type: Number,
    },

}, { timestamps: true });


const Verification = mongoose.model("Verification", verificationSchema);
export default Verification;