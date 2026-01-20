//import mongoose
const mongoose = require("mongoose")

const applicationsSchema = new mongoose.Schema({
    jobid: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    jobTitle: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true

    },
    location: {
        type: String,
        required: true

    },

    salary: {
        type: String,
        required: true

    },
    status: {
        type: String,
        enum: ["Pending","Applied", "Approved", "Rejected"],
        default:"Pending",
        required: true
        
    }

})
const applications = mongoose.model("applications", applicationsSchema)
module.exports = applications