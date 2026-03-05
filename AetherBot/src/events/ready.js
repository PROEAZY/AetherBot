const { Events, ActivityType } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        console.log(`Ready! Logged in as ${client.user.tag}`);

        const statuses = [
            { name: 'ProEazyOfficial', type: ActivityType.Watching },
            { name: 'AI Core Online', type: ActivityType.Playing },
            { name: 'Managing the Server', type: ActivityType.Listening }
        ];

        let i = 0;
        setInterval(() => {
            const status = statuses[i];
            client.user.setActivity(status.name, { type: status.type });
            i = (i + 1) % statuses.length;
        }, 15000); // Rotate every 15 seconds
    },
};
