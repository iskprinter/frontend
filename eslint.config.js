// @ts-check

import { defineConfig, globalIgnores } from 'eslint/config';
// Allows us to bring in the recommended rules for Angular projects from angular-eslint
import angular from 'angular-eslint';
// Allows us to bring in the recommended core rules from eslint itself
import eslint from '@eslint/js';
// Allows us to use the typed utility for our config, and to bring in the recommended rules for TypeScript projects from typescript-eslint
import tseslint from 'typescript-eslint';

export default defineConfig([
    globalIgnores(['dist/', 'coverage/']),
    {
        extends: [
            // Apply the recommended core rules
            eslint.configs.recommended,
            // Apply the recommended TypeScript rules
            ...tseslint.configs.recommended,
            // Optionally apply stylistic rules from typescript-eslint that improve code consistency
            ...tseslint.configs.stylistic,
            // Apply the recommended Angular rules
            ...angular.configs.tsRecommended,
        ],
        // Everything in this config object targets our TypeScript files (Components, Directives, Pipes etc)
        files: ['**/*.ts'],
        // IMPORTANT: Set the custom processor to enable inline template linting
        // This allows your inline Component templates to be extracted and linted with the same
        // rules as your external .html template files
        processor: angular.createProcessor(),
        // Override specific rules for TypeScript files (these will take priority over the extended configs above)
        rules: {
            '@angular-eslint/directive-selector': [
                'error',
                {
                    prefix: 'app',
                    style: 'camelCase',
                    type: 'attribute',
                },
            ],
            '@angular-eslint/component-selector': [
                'error',
                {
                    prefix: 'app',
                    style: 'kebab-case',
                    type: 'element',
                },
            ],
        },
    },
    {
        extends: [
            // Apply the recommended Angular template rules
            ...angular.configs.templateRecommended,
            // Apply the Angular template rules which focus on accessibility of our apps
            ...angular.configs.templateAccessibility,
        ],
        // Everything in this config object targets our HTML files (both external template files,
        // AND inline templates thanks to the processor set in the TypeScript config above)
        files: ['**/*.html'],
        rules: {},
    },
]);
