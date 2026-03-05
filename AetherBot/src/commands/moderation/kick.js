const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModeration } = require('../../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Select a member and kick them.')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to kick')
                .setRequired(true))
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('The reason for kicking'))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason') ?? 'No reason provided';
        const member = await interaction.guild.members.fetch(target.id).catch(console.error);

        if (!member) {
            return interaction.reply({ content: 'That user is not in this guild.', ephemeral: true });
        }

        if (!member.kickable) {
            return interaction.reply({ content: 'I cannot kick this user! Do they have a higher role? Do I have kick permissions?', ephemeral: true });
        }

        try {
            await member.kick(reason);
            await interaction.reply(`Successfully kicked ${target.tag} for reason: ${reason}`);
            await logModeration(interaction, 'Kick', target, reason);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'There was an error while executing the kick command.', ephemeral: true });
        }
    },
};
