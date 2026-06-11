const { REST, Routes, SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

const CLIENT_ID = '1511856516343271455';
const GUILD_ID = '1487137265330163977'; 
const TOKEN = process.env.DISCORD_TOKEN;

const commands = [
    new SlashCommandBuilder()
        .setName('ticket-setup')
        .setDescription('Configura o painel de tickets no canal atual.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .setDMPermission(false),
    new SlashCommandBuilder()
        .setName('ticket-add')
        .setDescription('Adiciona um membro ao ticket atual.')
        .addUserOption(option => option.setName('usuario').setDescription('O usuário a adicionar.').setRequired(true))
        .setDMPermission(false),
    new SlashCommandBuilder()
        .setName('ticket-remove')
        .setDescription('Remove um membro do ticket atual.')
        .addUserOption(option => option.setName('usuario').setDescription('O usuário a remover.').setRequired(true))
        .setDMPermission(false),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log(`⏳ Atualizando ${commands.length} comandos de barra...`);
        const data = await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            { body: commands },
        );
        console.log(`🟢 Sucesso! ${data.length} comandos registrados.`);
    } catch (error) {
        console.error('❌ Erro ao registrar:', error);
    }
})();
