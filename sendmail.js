const nodemailer = require('nodemailer');

async function sendApplictionEmail(recuiterEmail){

    const transport = nodemailer.createTransport({
        service: 'gmail',
        auth:{
            user: 'hobbitfrodobaggins01@gmail.com',
            pass: 'adgn wjke weqw zlce'
        }
    });

    const mailOption = {
        from: 'hobbitfrodobaggins01@gmail.com',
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