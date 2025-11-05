import { Actor } from 'apify';
import { PlaywrightCrawler } from 'crawlee';
import { router } from './routes.js';

// Initialize the Apify SDK
await Actor.init();

const proxyConfiguration = await Actor.createProxyConfiguration();

const crawler = new PlaywrightCrawler({
    proxyConfiguration,
    requestHandler: router,
    requestHandlerTimeoutSecs: 1200,
    navigationTimeoutSecs: 60,
    autoscaledPoolOptions: {
        maxConcurrency: 4,
        minConcurrency: 4,
        desiredConcurrency: 4,
    },
    browserPoolOptions: {
        useFingerprints: false,
        retireBrowserAfterPageCount: 4,
        maxOpenPagesPerBrowser: 1,
    },
    launchContext: {
        launchOptions: {
            args: [
                '--disable-gpu', // Mitigates the "crashing GPU process" issue in Docker containers
                '--no-sandbox', // Mitigates the "sandboxed" process issue in Docker containers
            ],
        },
    },
});

await crawler.run(['https://example.com']);

// Exit successfully
await Actor.exit();
