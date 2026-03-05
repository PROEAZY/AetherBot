const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('coinflip')
        .setDescription('Flip a coin!'),
    async execute(interaction) {
        const isHeads = Math.random() < 0.5;
        const result = isHeads ? 'Heads' : 'Tails';
        const flippedCoinStr = isHeads ? '🪙' : '🪙 (but pretending it shows tails)';

        await interaction.reply(`You flipped the coin and got: **${result}**! ${flippedCoinStr}`);
    },
};
