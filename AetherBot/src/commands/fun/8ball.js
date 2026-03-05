const { SlashCommandBuilder } = require('discord.js');

const answers = [
    // Positive
    "It is certain.", "It is decidedly so.", "Without a doubt.", "Yes definitely.", "You may rely on it.",
    "As I see it, yes.", "Most likely.", "Outlook good.", "Yes.", "Signs point to yes.",
    // Neutral
    "Reply hazy, try again.", "Ask again later.", "Better not tell you now.", "Cannot predict now.", "Concentrate and ask again.",
    // Negative
    "Don't count on it.", "My reply is no.", "My sources say no.", "Outlook not so good.", "Very doubtful."
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('8ball')
        .setDescription('Ask the magic 8-ball a question.')
        .addStringOption(option =>
            option.setName('question')
                .setDescription('The question you want to ask')
                .setRequired(true)
        ),
    async execute(interaction) {
        const question = interaction.options.getString('question');

        // Basic check, does it end in a question mark?
        if (!question.endsWith('?')) {
            // You don't HAVE to enforce this, but it's fun
            // return interaction.reply({ content: "You must ask a question! (end with `?`)", ephemeral: true});
        }

        await interaction.deferReply();

        // Artificial delay for dramatic effect
        setTimeout(async () => {
            const answer = answers[Math.floor(Math.random() * answers.length)];
            await interaction.editReply(`🎱 **Question:** ${question}\n\n**Answer:** ${answer}`);
        }, 1000);

    },
};
