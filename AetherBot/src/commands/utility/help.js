const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Lists all commands available in AetherBot.'),
    async execute(interaction) {
        // In a more complex bot, we would categorize these dynamically by reading the folders.
        // For this spec, we'll list them neatly.

        const embed = new EmbedBuilder()
            .setTitle('AetherBot Command List')
            .setDescription('Here are all the commands you can use with AetherBot.')
            .setColor('#00ff99')
            .addFields(
                { name: '🤖 AI', value: '`/ai [prompt]` - Ask the AI a question' },
                { name: '🛠️ Moderation', value: '`/ban [user]`, `/kick [user]`, `/timeout [user] [duration]`, `/clear [amount]`, `/warn [user] [reason]`' },
                { name: '⚙️ Utility', value: '`/serverinfo`, `/userinfo`, `/ping`, `/help`' },
                { name: '🎉 Fun', value: '`/meme`, `/coinflip`, `/8ball`' }
            )
            .setFooter({ text: 'ProEazyOfficial • AetherBot', iconURL: interaction.client.user.displayAvatarURL() });

        await interaction.reply({ embeds: [embed] });
    },
};
