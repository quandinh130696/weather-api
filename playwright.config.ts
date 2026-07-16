import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    timeout: 30000,

    fullyParallel: true,

    reporter: [
        ['list'],
        ['html']
    ],

    use: {

        ignoreHTTPSErrors: true,

        trace: 'retain-on-failure'

    }

});