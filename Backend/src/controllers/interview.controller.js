const pdfParse = require('pdf-parse')
const generateInterviewReport = require('../services/ai.service')
const interviewReportModel = require('../models/interviewReport.model')

async function generateInterviewController(req, res) {


    const resumeContent =await  (new  pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const interViewReportByAi = await generateInterviewReport({

        resume: resumeContent,
        selfDescription,
        jobDescription
    })


    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi

    })

    return res.status(201).json({
        message : `interview report generated successfully`,
        interviewReport
    })

}



async function getInterviewReportController(req, res) {
   const { interviewId } = req.params

   const interviewReport = await interviewReportModel.findById(interviewId)

   if (!interviewReport) {
    return res.status(404).json({
        message: "Interview report not found"
    })
   }

   return res.status(200).json({
       message: "Interview report found",
       interviewReport
   })

}

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id })

    return res.status(200).json({
        message: "Interview reports found",
        interviewReports
    })
}

module.exports = {
    generateInterviewController,
    getInterviewReportController,
    getAllInterviewReportsController
}