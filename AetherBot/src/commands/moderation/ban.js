const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModeration } = require('../../utils/logger');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Select a member and ban them.')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to ban')
                .setRequired(true))
        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('The reason for banning'))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason') ?? 'No reason provided';
        const member = await interaction.guild.members.fetch(target.id).catch(console.error);

        if (!member) {
            return interaction.reply({ content: 'That user is not in this guild.', ephemeral: true });
        }

        if (!member.bannable) {
            return interaction.reply({ content: 'I cannot ban this user! Do they have a higher role? Do I have ban permissions?', ephemeral: true });
        }

        try {
            await member.ban({ reason: reason });
            await interaction.reply(`Successfully banned ${target.tag} for reason: ${reason}`);
            await logModeration(interaction, 'Ban', target, reason);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'There was an error while executing the ban command.', ephemeral: true });
        }
    },
};
