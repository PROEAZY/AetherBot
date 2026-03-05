const { SlashCommandBuilder } = require('discord.js');
const { OpenAI } = require('openai');
const config = require('../../config');

let openai;
if (config.openaiKey) {
    openai = new OpenAI({ apiKey: config.openaiKey });
} else {
    console.warn("OpenAI API Key is missing. The /ai command will not work properly.");
}

// Simple in-memory storage: Map of userId -> Array of message objects
const userHistories = new Map();
const MAX_HISTORY_LENGTH = 10; // Keep the last 10 messages (5 user, 5 assistant)

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ai')
        .setDescription('Ask the AI a question!')
        .addStringOption(option =>
            option.setName('prompt')
                .setDescription('Your question or message for the AI')
                .setRequired(true)),
    async execute(interaction) {
        if (!openai) {
            return interaction.reply({ content: 'AI functionality is currently disabled or unconfigured.', ephemeral: true });
        }

        const prompt = interaction.options.getString('prompt');
        const userId = interaction.user.id;

        // Defer reply because AI generation can take a few seconds
        await interaction.deferReply();

        try {
            // Get or create user history
            if (!userHistories.has(userId)) {
                userHistories.set(userId, [
                    { role: "system", content: "You are AetherBot, an intelligent and helpful Discord bot for the ProEazyOfficial server. Keep responses concise and formatted well for Discord." }
                ]);
            }
            const history = userHistories.get(userId);

            // Add user prompt to history
            history.push({ role: 'user', content: prompt });

            // Call OpenAI
            const response = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo', // Or gpt-4 if preferred/available
                messages: history,
                max_tokens: 500,
            });

            const aiResponseText = response.choices[0].message.content;

            // Add AI response to history
            history.push({ role: 'assistant', content: aiResponseText });

            // Prune history if it gets too long (keep system prompt at index 0)
            if (history.length > MAX_HISTORY_LENGTH + 1) {
                // Remove the oldest 2 messages (1 user, 1 assistant) immediately after system prompt
                history.splice(1, 2);
            }

            // Split message if it's over Discord's 2000 character limit
            if (aiResponseText.length > 2000) {
                // Simple split by chunks of 2000 (a more robust split would look for newlines)
                const chunks = aiResponseText.match(/.{1,1999}/g);
                await interaction.editReply(chunks[0]);
                for (let i = 1; i < chunks.length; i++) {
                    await interaction.followUp(chunks[i]);
                }
            } else {
                await interaction.editReply(aiResponseText);
            }

        } catch (error) {
            console.error('OpenAI Error:', error);
            await interaction.editReply({ content: 'Sorry, I encountered an error while processing your request. Please try again later.' });
        }
    },
};
