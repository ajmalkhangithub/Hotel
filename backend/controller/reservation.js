// import ErrorHandler from "../error/error.js"; 
// import { Reservation } from "../models/reservationSchema.js";

// export const sendReservation = async (req, res, next) => {
//     const { firstName, lastName, email, phone, date } = req.body;

//     if (!firstName || !lastName || !email  || !phone || !date   ) {
//         return next(new ErrorHandler("Please fill the form", 400));
//     }

//     try {
//         await Reservation.create({ firstName, lastName, email, date });

//         res.status(200).json({
//             success: true,
//             message: "Reservation sent successfully"
//         });

//     } catch (error) {
//         if (error.name === "ValidationError") {
//             const validationError = Object.values(error.errors).map(err => err.message);
//             return next(new ErrorHandler(validationError.join(', '), 400));
//         }

       
//         return next(new ErrorHandler(error.message, 500));
//     }
// };

import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
    let reservations = req.body;

    // Wrap single object in array
    if (!Array.isArray(reservations)) {
        reservations = [reservations];
    }

    // Validate each reservation
    for (let r of reservations) {
        const { firstName, lastName, email, phone,time, date } = r;
        if (!firstName || !lastName || !email || !phone || !time || !date) {
            return next(new ErrorHandler("Please fill all required fields for each reservation", 400));
        }
    }

    try {
        // Save all reservations at once
        await Reservation.insertMany(reservations);
        res.status(200).json({
            success: true,
            message: "Reservations sent successfully"
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            const validationError = Object.values(error.errors).map(err => err.message);
            return next(new ErrorHandler(validationError.join(', '), 400));
        }
        return next(new ErrorHandler(error.message, 500));
    }
};

