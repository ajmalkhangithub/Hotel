import mongoose from "mongoose";
import validator from 'validator';

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [3, "firstname must contain minimum three character"],
        maxLength: [30, "firstname must contain maximum thirty  character"]
    },
    lastName: {
        type: String,
        required: true,
        minLength: [3, "firstname must contain minimum three character"],
        maxLength: [30, "lastName must contain maximum thirty  character"]
    },
    email: {
        type: String,
        required: true,
        validate: [validator.isEmail, "please provide a valid email"]
    },
    phone: {
        type: String,
        // required: true,
        minLength: [11, "phone must be 11 digits"],
        maxLength: [11, "phone number must be 11 digits"]
    },
     time: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
