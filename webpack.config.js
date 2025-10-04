const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: {
        main: ['./src3/script.js', './src/styles/main.css'],
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].bundle.js',
        clean: true, // Clean the output directory before each build
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'], // Process CSS files
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource', // Handle images
                generator: {
                    filename: 'assets/[name][ext]', // Output images to assets folder
                },
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/template.html', // Custom template (see below)
            filename: 'index.html',
            inject: 'body', // Inject scripts at the bottom of the body
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'src/menu', to: 'assets/menu' }, // Copy images from index.html
                { from: 'src/main', to: 'assets/main' }, // Copy images from index.html
                { from: 'src2/icon', to: 'assets/icon' }, // Copy images from index2.html
                { from: 'src3/img', to: 'assets/img' }, // Copy images from index3.html
            ],
        }),
    ],
    mode: 'development', // Use 'production' for minified output
};