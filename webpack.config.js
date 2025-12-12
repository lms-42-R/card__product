const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
    mode: isDevelopment ? 'development' : 'production',
    
    // Точка входа
    entry: './src/index.js',
    
    // Куда собирать
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
        clean: true, // Очищать dist при каждой сборке
    },
    
    // Dev-сервер
    devServer: {
        static: {
            directory: path.join(__dirname, 'public'),
        },
        port: 3000,
        hot: true, // Горячая перезагрузка
        open: true, // Автоматически открывать браузер
        historyApiFallback: true, // Для React Router
        client: {
            overlay: {
                errors: true,
                warnings: false,
            },
        },
    },
    
    // Правила обработки файлов
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        plugins: [
                            isDevelopment && require.resolve('react-refresh/babel')
                        ].filter(Boolean),
                    }
                }
            },
            {
                test: /\.css$/, 
                use: ['style-loader', 'css-loader',]
            },
            {
                        test: /\.module\.s[ac]ss$/i,
                use: [
                'style-loader',
                {
                    loader: 'css-loader',
                    options: {
                    modules: {
                        localIdentName: '[name]__[local]___[hash:base64:5]', // Формат имен классов
                    },
                    },
                },
                'sass-loader',
                ],
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name][ext]'
                }
            }
        ]
    },
    
    // Плагины
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            filename: 'index.html',
        }),
        isDevelopment && new ReactRefreshWebpackPlugin(),
    ].filter(Boolean),
    
    // Расширения файлов (чтобы не писать .js, .jsx при импорте)
    resolve: {
        extensions: ['.js', '.jsx']
    },
    
    // Devtool для отладки
    devtool: isDevelopment ? 'eval-source-map' : 'source-map',
};