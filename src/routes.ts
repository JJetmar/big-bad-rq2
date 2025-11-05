import { createPlaywrightRouter, sleep } from 'crawlee';

export const router = createPlaywrightRouter();

router.addDefaultHandler(async ({ request, log: oldLog, crawler }) => {
    const log = oldLog.child({ prefix: `(${request.id})`});
    log.info(`STARTING ${request.loadedUrl}`);

    for (let i = 0; i < 10 * 60; i++) { // 10 minutes
        await sleep(1000);

        if (i % (3 * 60) === 0) { // every 3 minutes add new request
            const url = new URL(request.loadedUrl);
            url.searchParams.set('rand', `${Math.random()}`);
            await crawler.addRequests([{
                url: url.href,
                label: 'detail',
            }])
        }
    }

    log.info(`ENDING ${request.loadedUrl}`);
});

router.addHandler('detail', async ({ request, log: oldLog }) => {
    const log = oldLog.child({ prefix: `(${request.id})`});
    log.info(`STARTING ${request.loadedUrl}`);

    await sleep(5 * 60 * 1000);

    log.info(`ENDING ${request.loadedUrl}`);
});
