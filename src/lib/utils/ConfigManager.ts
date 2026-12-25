/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { file, type BunFile } from "bun";
import { parse, stringify } from "hjson";

import { resolve } from "node:path";

import { Logger } from "./Logger.ts";
import { util } from "./util.ts";

import type { Config, PartialConfig } from "../types/config.d.ts";

const CONFIG_FILENAME = "config.hjson";
const IS_DEV = process.env.NODE_ENV === "development";

const defaultConfig: Config = {
    name: "Snippet",
    logging: {
        info: true,
        debug: IS_DEV,
        warn: true,
        error: true,
        timestamp: true
    },
    database: {
        host: "127.0.0.1",
        user: "root",
        password: "password",
        database: "database",
        port: 5432
    },
    auth: {
        discord: {
            clientId: "",
            clientSecret: "",
            redirectURI: ""
        }
    },
    media: {
        origin: "http://127.0.0.1:3000",
        storageDir: "/opt/Snippet/storage",
        publicDir: "/var/www/example.domain.tld/i",
        maxPermanentSize: 104857600
    }
};

/**
 * Shared interface for config access.
 */
export class ConfigManager {
    private readonly logger = new Logger({
        info: true,
        debug: false,
        warn: false,
        error: true,
        timestamp: true
    });

    /**
     * The path to the config file. Includes the file name.
     */
    private readonly configPath: string;
    /**
     * The config file.
     */
    private readonly cfg: BunFile;

    /**
     * Create an instance of `ConfigManager`.
     * @param configPath The path to the config file. Must include a trailing `/`.
     */
    constructor(configPath: string) {
        // TODO: Replace this with `import.meta.resolve` once Vite supports it.
        this.configPath = resolve(import.meta.dirname, `${configPath}${CONFIG_FILENAME}`);
        this.cfg = file(this.configPath);
    }

    /**
     * Load a config from disk.
     */
    async load(): Promise<Config> {
        let config: PartialConfig = {};

        if (await this.cfg.exists()) {
            this.logger.info("Config Manager", `Sourcing config "${this.configPath}".`);
            config = parse(await this.cfg.text());
        } else {
            config = {
                ...defaultConfig
                // NOTE: Dynamic properties go here. As of right now, there are none.
            };
        }

        const res = util.mergeDeep(defaultConfig, config);
        await this.save(res, false);

        return res;
    }

    /**
     * Save a config to disk.
     * @param config The config to save.
     * @param log Whether to log the action to console. Default is `true`.
     */
    async save(config: Config, log = true): Promise<void> {
        if (log) this.logger.info("Config Manager", `Saving config to file.`);
        await this.cfg.write(stringify(config));
    }
}
