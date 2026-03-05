const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('meme')
        .setDescription('Get a random meme from Reddit!'),
    async execute(interaction) {
        await interaction.deferReply(); // It might take a moment to fetch

        try {
            // Using a public meme API that scrapes Reddit
            const response = await fetch('https://meme-api.com/gimme');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            // Check for NSFW content if the channel is not NSFW (Optional but good practice)
            if (data.nsfw && !interaction.channel.nsfw) {
                return await interaction.editReply('Whoops! Found an NSFW meme, but this channel is SFW. Try again!');
            }

            const embed = new EmbedBuilder()
                .setTitle(data.title)
                .setURL(data.postLink)
                .setImage(data.url)
                .setFooter({ text: `r/${data.subreddit} • Upvotes: ${data.ups}` })
                .setColor('Random');

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error fetching meme:', error);
            await interaction.editReply('Sorry, I couldn\'t fetch a meme right now. Try again later!');
        }
    },
};
