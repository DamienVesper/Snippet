/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { DeepPartial } from "./utils/util.ts";

export interface Config {
    /**
     * The name of the application. Used in the header of all pages.
     * @default "Snippet"
     */
    name: string;
    /**
     * Logging configuration.
     */
    logging: {
        /**
         * Whether to log the current timestamp. Useful to disable if a timestamp is already prepended to logs (i.e.
         * `journalctl`).
         */
        timestamp: boolean;
        /**
         * Whether to log informative messages.
         * @default true
         */
        info: boolean;
        /**
         * Whether to log `debug` information. Default enabled on development, disabled otherwise.
         */
        debug: boolean;
        /**
         * Whether to log warnings.
         * @default true
         */
        warn: boolean;
        /**
         * Whether to log errors. In production, these are sent to the server / client webhooks if available.
         * @default true
         */
        error: boolean;
        /**
         * Webhook to log client errors.
         */
        clientWebhook?: string;
        /**
         * Webhook to log bot + SSR errors.
         */
        serverWebhook?: string;
    };
    /**
     * PostgreSQL database for account storage.
     */
    database: {
        /**
         * @default "127.0.0.1"
         */
        host: string;
        /**
         * @default "root"
         */
        user: string;
        /**
         * @default "password"
         */
        password: string;
        /**
         * @default "database"
         */
        database: string;
        /**
         * @default 5432
         */
        port: number;
    };
    auth: {
        discord: {
            /**
             * The client ID of the Discord application used for OAuth.
             */
            clientId: string;
            /**
             * The client secret of the Discord application used for OAuth.
             */
            clientSecret: string;
            /**
             * The redirect URI for the Discord application in OAuth flow.
             */
            redirectURI: string;
        };
    };
    media: {
        /**
         * The origin of this site.
         * @example `https://example.domain.tld`
         */
        origin: string;
        /**
         * The location where media files are stored on your physical server.
         */
        storageDir: string;
        /**
         * The location where media is symlinked to on your physical server.
         */
        publicDir: string;
        /**
         * The maximum file size for permanent uploads, in bytes.
         * @default 104857600
         */
        maxPermanentSize: number;
    };
}

export type PartialConfig = DeepPartial<Config>;
