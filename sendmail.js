const nodemailer = require('nodemailer');

async function sendApplictionEmail(recuiterEmail){

    const transport = nodemailer.createTransport({
        service: 'gmail',
        auth:{
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });

    const mailOption = {
        from: process.env.EMAIL_USER,
        to: recuiterEmail,
        subject: 'Application for Java Devloper (Contract) Position',
        text: 'Dear Recruiter,\n\nI came across your job position and would like to apply. Please find my resume attached.\n\nRegards,\nTejaswa Rai',
        attachments: [
            {
                filename: 'resume.docx',
                path:  './resume.docx'
            }
        ]
    };

    const info = await transport.sendMail(mailOption);

    console.log('Email is send',recuiterEmail);
    console.log('message ID',info.messageId);

}

module.exports = sendApplictionEmail;
