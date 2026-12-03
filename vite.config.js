
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
    ],

    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },

    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: 'pdf-fonts',
                            test: /pdfmake[\\/]build[\\/]vfs_fonts/,
                            priority: 30,
                        },
                        {
                            name: 'pdfmake',
                            test: /node_modules[\\/]pdfmake/,
                            priority: 20,
                        },
                        {
                            name: 'jszip',
                            test: /node_modules[\\/]jszip/,
                            priority: 10,
                        },
                        {
                            name: 'vendor',
                            test: /node_modules/,
                            maxSize: 500000,
                        },
                    ],
                },
            },
        },
    },
});
