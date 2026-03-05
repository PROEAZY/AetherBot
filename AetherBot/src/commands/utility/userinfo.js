const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('userinfo')
        .setDescription('Provides information about a specific user or yourself.')
        .addUserOption(option =>
            option.setName('target')
                .setDescription('The user to get info for (optional)')
        ),
    async execute(interaction) {
        const target = interaction.options.getUser('target') || interaction.user;
        const member = await interaction.guild.members.fetch(target.id).catch(console.error);

        const embed = new EmbedBuilder()
            .setAuthor({ name: target.tag, iconURL: target.displayAvatarURL({ dynamic: true }) })
            .setThumbnail(target.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: 'Username', value: target.username, inline: true },
                { name: 'User ID', value: target.id, inline: true },
                { name: 'Joined Server', value: member ? member.joinedAt.toDateString() : 'Unable to determine', inline: true },
                { name: 'Joined Discord', value: target.createdAt.toDateString(), inline: true },
            )
            .setColor('#0099ff')
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
