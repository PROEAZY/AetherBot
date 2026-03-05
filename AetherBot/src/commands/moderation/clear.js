const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModeration } = require('../../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Delete up to 99 messages.')
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('Number of messages to clear')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(99))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const amount = interaction.options.getInteger('amount');

        try {
            const deletedOptions = await interaction.channel.bulkDelete(amount, true);
            await interaction.reply({ content: `Successfully deleted \`${deletedOptions.size}\` messages.`, ephemeral: true });

            // Log the action (no specific target user, just the channel)
            await logModeration(interaction, 'Clear', null, `Cleared ${deletedOptions.size} messages in #${interaction.channel.name}`);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'There was an error trying to prune messages in this channel!', ephemeral: true });
        }
    },
};
