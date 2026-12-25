/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { styleText } from "node:util";

import type { Config } from "../types/config.d.ts";

/**
 * Custom logger. Do not use this outside of a Node-like environment.
 */
export class Logger {
    constructor(protected readonly config: Config["logging"]) {}

    clear(): void {
        console.clear();
    }

    protected log(fn = console.log, levelText: string, topic: string, ...args: any[]): void {
        let message = "";

        if (this.config.timestamp) {
            const time = new Date();

            const second = time.getSeconds().toString().padStart(2, "0");
            const minute = time.getMinutes().toString().padStart(2, "0");
            const hour = time.getHours().toString();

            const day = time.getDate().toString().padStart(2, "0");
            const month = (time.getMonth() + 1).toString().padStart(2, "0");
            const year = time.getFullYear().toString().padStart(2, "0");

            message += styleText(["reset", "dim"], `${month}/${day}/${year} ${hour}:${minute}:${second}`);
            message += styleText("dim", " | ");
        }

        message += levelText;
        message += styleText("dim", " | ");
        message += styleText("bold", topic);
        message += styleText("dim", " |");
        message += styleText("reset", "");

        fn(message, ...args);
    }

    info(topic: string, ...args: any[]): void {
        if (!this.config.info) return;
        this.log(console.info, styleText(["bold", "cyan"], "INFO"), topic, ...args);
    }

    warn(topic: string, ...args: any[]): void {
        if (!this.config.warn) return;
        this.log(console.warn, styleText(["bold", "yellow"], "WARN"), topic, ...args);
    }

    error(topic: string, ...args: any[]): void {
        if (!this.config.error) return;
        this.log(console.error, styleText(["bold", "red"], "ERROR"), topic, ...args);
    }

    debug(topic: string, ...args: any[]): void {
        if (!this.config.debug) return;
        this.log(console.debug, styleText(["bold", "white"], "DEBUG"), topic, ...args);
    }
}
