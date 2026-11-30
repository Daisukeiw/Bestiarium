const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// O expo-sqlite importa um .wasm na web. As telas do app (que usam SQLite) são bloqueadas no navegador,
// mas o Expo Router empacota todas as rotas, então o Metro precisa reconhecer esse tipo de arquivo.
config.resolver.assetExts.push('wasm');

module.exports = config;
