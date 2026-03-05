const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModeration } = require('../../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Warn a user.')
        .addUserOption(option =>
            option.setName('target')
                .setDescription('The user to warn')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('The reason for warning')
                .setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason');

        try {
            // Here you would typically save the warning to a database.
            // For now, we'll just log it and DM the user if possible.

            try {
                await target.send(`You have been warned in **${interaction.guild.name}** for: \`${reason}\``);
            } catch (dmError) {
                console.log(`Could not DM user ${target.tag} about warning.`);
            }

            await interaction.reply({ content: `Successfully warned ${target.tag} for: ${reason}` });
            await logModeration(interaction, 'Warn', target, reason);

        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'There was an error while executing the warn command.', ephemeral: true });
        }
    },
};
