const mongoose = require('mongoose')


/**
 * - job decribe schema:String
 * - resume text :String
 * - self description :String
 * 
 * 
 * - match score  :num
 * 
 * - technical questions :
 * 
 *          [ {
 *            question : "",
 *            intention : "",
 *             answer : "",
 *          } ]
 * 
 * - Behavioral questions :
 * 
 *         [ {
 *            question : "",
 *            intention : "",
 *             answer : "",
 *          } ]
 * 
 * 
 * - skill gaps :
 *          [{
 *             skill:"",
 *              severity:{
 *                  enum:["low", "med", "high"]
 *                  }
 *          
 *          }]
 * 
 * 
 * - preparation plan :
 * [{
 *             skday ill:num,
 *              focous : 
 *          
 *          }]
 */


const technicalQuestionSchema = new mongoose.Schema({

    question: {
        type: String,
        required: [true, ' technical question is required ']
    },

    intention: {
        type: String,
        required: [true, ' intention  is required ']
    },

    answer: {
        type: String,
        required: [true, ' answer  is required ']
    }

}, {
    _id: false
})


const behavioralQuestionSchema = new mongoose.Schema({

    question: {
        type: String,
        required: [true, ' technical question is required ']
    },

    intention: {
        type: String,
        required: [true, ' intention  is required ']
    },

    answer: {
        type: String,
        required: [true, ' answer  is required ']
    }

}, {
    _id: false
})


const skillGapSchema = new mongoose.Schema({

    skill: {
        type: String,
        required: [true, "skill is required"]
    },

    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "severity is required"]
    }

}, {
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "Day is Required"]
    },
    focus: {
        type: String,
        required: [true, "focus is required"],

    },
    tasks: [{
        type: String,
        required: [true, "Task is required"]
    }]
},{
    _id: false
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, 'Job decsription is required']

    },

    resume: {
        type: String,

    },

    selfDescription: {
        type: String,
    },

    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },


    technicalQuestion: [technicalQuestionSchema],
    behavioralQuestion: [behavioralQuestionSchema],
    skillGap: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'

    },

    title: {
        type: String,
        required: [true, 'Title is required']
    }


}, {
    timestamps: true
})



const interviewReportModel  = mongoose.model('InterviewReport', interviewReportSchema )

module.exports = interviewReportModel