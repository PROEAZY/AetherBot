const { EmbedBuilder } = require('discord.js');
const config = require('../config');

module.exports = {
    async logModeration(interaction, action, target, reason) {
        if (!config.logChannelId) return;

        const logChannel = interaction.guild.channels.cache.get(config.logChannelId);
        if (!logChannel) {
            console.warn(`[LOGGER] Could not find log channel with ID: ${config.logChannelId}`);
            return;
        }

        const embed = new EmbedBuilder()
            .setTitle(`Moderation Action: ${action}`)
            .setColor(getActionColor(action))
            .addFields(
                { name: 'Target', value: target ? `${target.tag} (${target.id})` : 'Unknown', inline: true },
                { name: 'Moderator', value: `${interaction.user.tag} (${interaction.user.id})`, inline: true },
                { name: 'Reason', value: reason || 'No reason provided' }
            )
            .setTimestamp();

        try {
            await logChannel.send({ embeds: [embed] });
        } catch (error) {
            console.error(`[LOGGER] Failed to send log message:`, error);
        }
    }
};

function getActionColor(action) {
    switch (action.toLowerCase()) {
        case 'ban': return '#FF0000'; // Red
        case 'kick': return '#FFA500'; // Orange
        case 'timeout': return '#FFFF00'; // Yellow
        case 'warn': return '#FFC0CB'; // Pink
        case 'clear': return '#ADD8E6'; // Light Blue
        default: return '#808080'; // Gray
    }
}
