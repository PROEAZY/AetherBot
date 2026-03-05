const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong and latency!'),
    async execute(interaction) {
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });

        // We calculate roundtrip latency by comparing the time the reply was created 
        // vs the time the original interaction was created.
        const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

        await interaction.editReply(`Pong! 🏓\nAPI Latency: \`${Math.round(interaction.client.ws.ping)}ms\`\nRoundtrip Latency: \`${roundtripLatency}ms\``);
    },
};
