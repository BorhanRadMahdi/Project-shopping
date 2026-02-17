const request = require('supertest');
const app = require('../src/index'); // Adjust the path if necessary

describe('Index Controller', () => {
    it('should return 200 for the root route', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });

    // Add more tests for other routes and functionalities as needed
});