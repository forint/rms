const path = require('path');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const RemoveEmptyScriptsPlugin = require('webpack-remove-empty-scripts');

module.exports = {
    mode: "production",
    // Вказуємо, де лежать вихідні файли
    // context: path.resolve(__dirname, 'src'),

    entry: {
        // Кожен файл — окрема точка входу (генерує пару JS + CSS або просто JS)
        'swiper': './js/swiper.js',
        'init': './js/init.js',
        'style-swiper': './css/swiper.css',
        'critical': './css/critical.css',
        'mobile': './css/mobile.css',
        'tablet': './css/tablet.css',
        'small-desktop': './css/small-desktop.css',
        'desktop': './css/desktop.css',
        // 'lucide': './css/lucide.css', > 50kb
    },

    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'javascript/[name].min.js',
        clean: true,
    },

    module: {
        rules: [
            {
                test: /\.(png|jpg|gif|svg|webp)$/i,
                type: 'asset/resource', // Копіює файл і повертає URL
                generator: {
                    filename: 'images/[hash][ext][query]' // Налаштування шляху збереження
                }
            },
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, "css-loader"],
            },
        ],
    },

    optimization: {
        minimizer: [
            `...`, // Мініфікація JS (Terser) за замовчуванням
            new CssMinimizerPlugin(), // Мініфікація CSS
        ],
    },

    plugins: [
        // 1. Видаляє порожні .js файли, які Webpack створює для CSS-точок входу
        new RemoveEmptyScriptsPlugin(),

        // 2. Витягує CSS в окремі файли
        new MiniCssExtractPlugin({
            filename: "stylesheet/[name].min.css",
        }),
    ],
};