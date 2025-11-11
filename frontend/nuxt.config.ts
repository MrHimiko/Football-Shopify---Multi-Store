export default defineNuxtConfig({
    compatibilityDate: '2025-11-01',
    
    devtools: { enabled: true },
    
    modules: ['@pinia/nuxt'],
    
    devServer: {
        host: '0.0.0.0',
        port: 3000
    },
    
    app: {
        head: {
            title: 'Shopify Headless Store',
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' }
            ]
        }
    },

    vite: {
        server: {
            host: '0.0.0.0',
            allowedHosts: ['footballshopify.store', 'www.footballshopify.store']
        }
    },
    
    runtimeConfig: {
        public: {
            apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://footballshopify.store/api'
        }
    }
})