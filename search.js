async function searchJobs(page){

    const searchUrl = 'https://www.linkedin.com/search/results/content/?keywords=Java%20Developer%20Contract';

    await page.goto(searchUrl,{waitUntill: 'networkidle2'});

    console.log('Search page load ho gaya, screenshot le rahe hain...');
    await page.screenshot({ path: 'C:\\Users\\Tejaswa Rai\\Documents\\jobsearch\\search_debug.png' });

    await page.waitForSelector('[componentkey]', { timeout: 15000 });

    const posts = await page.evaluate(()=>{
        const postElements = document.querySelectorAll('[componentkey]');

        const allPostText = [];

        postElements.forEach(post =>{
            allPostText.push(post.innerText);
        });
        return allPostText;
    });

     const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
     const jobsWithEmails = [];

     posts.forEach(postText =>{

        const foundEmails = postText.match(emailPattern);
        if(foundEmails){
            jobsWithEmails.push({
                text: postText,
                emails: foundEmails,
            });
        }
     });

     return jobsWithEmails;

}

module.exports = searchJobs;