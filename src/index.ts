import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.Channel_ID) {
            await say(`Welcome <@${event.user}> i am super happy to have you here :D`)
        }
    });
    app.message(':wave:', async ({ message, say }) => {
        // Handle only newly posted messages here
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Hello, <@${message.user}>`);
        }
    });
    app.message(/loek|Loekman/i, async ({ message, say }) => {
        // Handle only newly posted messages here
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`<@${message.user}> Loek is such a beautiful name!`);
        }
    });
    app.message('!', async ({ message, say, client }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`That's a statement! P.S. idk what you said :D`);

            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: 'bangbang',
            });
        }
    });
    app.command('/testloekman', async ({ command, ack, respond }) => {
        // Acknowledge command request
        await ack();

        await respond(`${command.text}`);
    });


    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();