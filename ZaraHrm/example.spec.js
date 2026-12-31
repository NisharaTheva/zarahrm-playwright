import {test, expect} from '@playwright/test';

test ('Search zarahrm ongoogle chrome', async ({page}) => {
    await page.goto('https://www.google.com/');
    
    await expect(page).toHaveTitle(/Google/);

    await page.goto('https://zarahrm.com/');

    await expect(page).toHaveTitle(/ZaraHRM/);

});

// test ('search ZaraHrm on google', async ({page}) => {
//   await page.goto('https://zarahrm.com/');

//   await expect(page).toHaveTitle(/ZaraHrm/);
// });