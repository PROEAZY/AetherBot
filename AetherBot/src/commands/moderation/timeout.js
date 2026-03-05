const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModeration } = require('../../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('timeout')
        .setDescription('Timeout a member.')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to timeout')
                .setRequired(true))
        .addIntegerOption(option =>
            option
                .setName('duration')
                .setDescription('Duration of timeout in minutes')
                .setRequired(true))
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('The reason for the timeout'))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const duration = interaction.options.getInteger('duration');
        const reason = interaction.options.getString('reason') ?? 'No reason provided';

        const member = await interaction.guild.members.fetch(target.id).catch(console.error);

        if (!member) {
            return interaction.reply({ content: 'That user is not in this guild.', ephemeral: true });
        }

        if (!member.manageable) { // Can't check "timeoutable" directly without manage roles technically in discord.js easily sometimes, manageable is usually enough, but let's just try catch
            return interaction.reply({ content: 'I cannot timeout this user!', ephemeral: true });
        }

        try {
            const msDuration = duration * 60 * 1000;
            await member.timeout(msDuration, reason);
            await interaction.reply(`Successfully timed out ${target.tag} for ${duration} minutes. Reason: ${reason}`);
            await logModeration(interaction, `Timeout (${duration}m)`, target, reason);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'There was an error while executing the timeout command. It might be due to role hierarchy.', ephemeral: true });
        }
    },
};
