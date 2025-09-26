const fs = require('fs');
const path = require('path');
const plugins = [];

const loadPlugins = () => {
    const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
    return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
}

const addPlugins = () => {
    const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
    return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
}

const getPlugins = () => {
    return plugins;
}

const deletePlugins = () => {
    plugins = [];
}

module.exports = {
    getPlugins,
    deletePlugins,
    addPlugins,
    loadPlugins,
}