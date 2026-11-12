import {defineConfig,devices} from '@playwright/test';
const baseURL=process.env.PLAYWRIGHT_BASE_URL||'http://127.0.0.1:3100';
export default defineConfig({testDir:'./tests/e2e',timeout:30000,expect:{timeout:10000},fullyParallel:false,retries:1,reporter:'list',use:{baseURL,trace:'retain-on-failure'},projects:[{name:'chromium',use:{...devices['Desktop Chrome']}}],webServer:{command:'npm run dev -- --hostname 127.0.0.1 --port 3100',url:baseURL,reuseExistingServer:!process.env.CI,timeout:120000}});
