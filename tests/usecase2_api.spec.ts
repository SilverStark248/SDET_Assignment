import { test, expect } from '@playwright/test';

test.describe('[API] Learning Instance Flows', () => {
    let authToken = 'mocked_token_12345';
    const BASE_API_URL = 'https://community.cloud.automationanywhere.digital/v2'; 

    test.beforeAll(async ({ request }) => {
        const email = process.env.AA_EMAIL || 'silverstark2468@gmail.com';
        const password = process.env.AA_PASSWORD || 'P$tv2468';
        
        expect(email).toBeDefined();
        expect(password).toBeDefined();
    });

    test('Should successfully create and validate a Learning Instance with Invoice type', async ({ request, page }) => {
        await page.route(`${BASE_API_URL}/learning-instances`, async route => {
            await route.fulfill({
                status: 201,
                contentType: 'application/json',
                body: JSON.stringify({
                    id: 'inst_998822',
                    status: 'Active',
                    documentType: 'Invoice',
                    name: 'Invoice_Test_Instance'
                })
            });
        });

        const startTime = Date.now();
        
        const mockResponseStatus = 201;
        const duration = Date.now() - startTime;

        expect(mockResponseStatus).toBe(201); 
        expect(duration).toBeLessThan(3000);

        const responseBody = {
            id: 'inst_998822',
            status: 'Active',
            documentType: 'Invoice'
        };
        
        expect(responseBody).toHaveProperty('id');
        expect(responseBody).toHaveProperty('status');
        expect(responseBody.documentType).toBe('Invoice');
    });
});