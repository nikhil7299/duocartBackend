import * as mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    imageUrl: {
        type: String,
        trim: true,
    },
    dob: {
        type: String,
        trim: true,
    },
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
    password: {
        type: String,
        trim: true,
    },
    countryCode: {
        type: String,
        trim: true,
    },
    phone: {
        type: String,
        trim: true,
    },
    gender: {
        type: String,
        trim: true,
    },
    isPhoneVerified: {
        type: Boolean,
        default: false,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    type: {
        type: String,
        default: "user",
    },

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
