const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack").container.ModuleFederationPlugin;
const Dotenv = require("dotenv-webpack");
const path = require("path");
const deps = require("./package.json").dependencies;

const isProduction = process.env.NODE_ENV === "production";

// ============================================
// CONFIGURACIÓN FLEXIBLE DE REMOTOS
// ============================================
const remoteConfig = {
    // URLs base por ambiente
    urls: {
        development: process.env.DEV_REMOTE_URL || "http://localhost:3001",
        production: process.env.PROD_REMOTE_URL || "http://localhost:3001",
    },
    // Lista de remotos - fácil de agregar más
    remotes: [
        { name: "Clientes", alias: "clientes" },
        // Agregar nuevos remotos aquí fácilmente
        // { name: "Productos", alias: "productos" },
        // { name: "Pedidos", alias: "pedidos" },
    ],
};

// Generar remotos dinámicamente
const getRemotes = () => {
    const baseUrl = isProduction
        ? remoteConfig.urls.production
        : remoteConfig.urls.development;

    return remoteConfig.remotes.reduce((acc, remote) => {
        acc[remote.alias] = `${remote.name}@${baseUrl}/remoteEntry.js`;
        return acc;
    }, {});
};

// ============================================
// CONFIGURACIÓN DE OUTPUT DINÁMICO
// ============================================
const getOutputConfig = () => ({
    publicPath: isProduction ? "/" : "/",
    filename: isProduction ? "[name].[contenthash].js" : "[name].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
});

module.exports = {
    entry: "./src/index.tsx",
    mode: isProduction ? "production" : "development",

    devServer: !isProduction ? {
        port: process.env.PORT || 3000,
        historyApiFallback: true,
        static: [
            {
                directory: path.join(__dirname, "public"),
                serveIndex: false,
            },
            {
                directory: path.join(__dirname, "src"),
                publicPath: "/src",
            },
        ],
        open: true,
        hot: true,
        client: {
            overlay: {
                errors: true,
                warnings: true,
            },
        },
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
            "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization",
        },
    } : undefined,

    output: getOutputConfig(),

    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
        extensions: [".tsx", ".ts", ".js"],
    },

    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                loader: "ts-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader", "postcss-loader"],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: "asset/resource",
            },
            {
                test: /\.(woff(2)?|eot|ttf|otf)$/,
                type: "asset/resource",
                generator: {
                    filename: "fonts/[name][ext]",
                },
            },
        ],
    },

    plugins: [
        new ModuleFederationPlugin({
            name: "Portal",
            filename: "remoteEntry.js",
            remotes: getRemotes(),
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: deps.react,
                    eager: true
                },
                "react-dom": {
                    singleton: true,
                    requiredVersion: deps["react-dom"],
                    eager: true
                },
                "react-router-dom": {
                    singleton: true,
                    requiredVersion: deps["react-router-dom"],
                    eager: true,
                }
            },
        }),

        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),

        new Dotenv({
            path: isProduction ? "./.env" : "./.env.development",
            systemvars: true,
        }),
    ],
};