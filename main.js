const loginLinkedIn = require('./login');
const searchJobs = require('./search');
const sendApplicationEmail = require('./sendmail');



async function mainFun(){
    const {browser , page} = await loginLinkedIn();
    const jobswithEmails = await searchJobs(page);


    for(const job of jobswithEmails){
        for(const email of job.emails){
            await sendApplicationEmail(email);

        }
    }

    await browser.close();
    console.log('All Done')
}

mainFun();