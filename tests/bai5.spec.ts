import {test, expect} from "@playwright/test"

test.describe("ToDOMVC", () => {
    test("Kiểm tra danh sách", async ({page})=> {
        await page.goto('https://demo.playwright.dev/todomvc/#/');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
        await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('test');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
        await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('test2');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
        await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('test3');
        await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
        const todoItems = page.getByRole('listitem').filter({
            has: page.getByRole('checkbox'),
        });

        await expect(todoItems).toHaveCount(3);
        await expect(todoItems).toHaveText(['test3', 'test2', 'test']);
        await page.pause();

    });
    test("Tích hoàn thành 1 công việc bất kỳ bằn", async ({page})=> {


    });

});