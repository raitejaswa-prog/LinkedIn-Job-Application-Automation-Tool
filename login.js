const puppeteer = require('puppeteer');

async function loginLinkedIn(){

    const browser = await puppeteer.launch({headless:false});
    const page = await browser.newPage();

    await page.goto('https://www.linkedin.com/login/');
    console.log('Login Page is load');
    await page.screenshot({ path: 'C:\\Users\\Tejaswa Rai\\Documents\\jobsearch\\before_login.png' });


    await page.waitForSelector('input[autocomplete="username webauthn"]', { timeout: 1000 });

    const emailHandle = await page.$('input[autocomplete="username webauthn"]');
    await emailHandle.click();
    await emailHandle.type('hobbitfrodobaggins01@gmail.com',{delay:100});

    const passwordHandle = await page.$$('input[autocomplete="current-password"]');

    let visiblePasswordHandle = null;

    for(const handle of passwordHandle){
        const box = await handle.boundingBox();

        if(box){
            visiblePasswordHandle = handle;
            break;
        }

    }

    await visiblePasswordHandle.click();
    await visiblePasswordHandle.type('frodo123@',{delay:100});

    console.log('Email/password fill ho gaye, ab screenshot le rahe hain confirm karne ke liye...');
    await page.screenshot({ path: 'C:\\Users\\Tejaswa Rai\\Documents\\jobsearch\\before_submit.png' });

     await page.evaluate(() =>{
         const buttons = Array.from(document.querySelectorAll('button'));
        const signInButton = buttons.find(btn => btn.textContent.trim() === 'Sign in');
        if (signInButton) signInButton.click();
     })

      await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 30000 }).catch(() => {
        console.log('Some Error ');
    });

    console.log('Login attempt Done');

    return {browser , page};
    
}

module.exports = loginLinkedIn;