<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { MEDIA_MAX_PERM_SIZE } from "$app/env/public";
    import { enhance } from "$app/forms";
    import Trash from "@lucide/svelte/icons/trash";

    import type { MediaType } from "#lib/server/db/models/Media.ts";
    import type { UserType } from "#lib/server/db/models/User.ts";
    import { helpers } from "#lib/utils/helpers.ts";

    // oxfmt-ignore
    const {
        adminView,
        formatter,
        media
    }:
        | {
            adminView: true;
            formatter: Intl.DateTimeFormat;
            media: Pick<MediaType, "createdAt" | "filename" | "name" | "mimeType" | "size"> & Pick<UserType, "avatar" | "discordId" | "username">;
        }
        | {
            adminView: false;
            formatter: Intl.DateTimeFormat;
            media: Pick<MediaType, "createdAt" | "filename" | "name" | "mimeType" | "size">;
        } = $props();
</script>

<div class="upload-card max-w-full min-w-0 overflow-hidden rounded-lg border border-border bg-card hover:border-accent">
    <a
        href="/i/{media.filename}"
        target="_blank"
        class="relative flex aspect-video flex-col items-center justify-center gap-[0.35rem] overflow-hidden bg-background-hover"
    >
        {#if media.mimeType?.startsWith("video/")}
            <!-- svelte-ignore a11y_media_has_caption -->
            <video src="/i/{media.filename}" preload="metadata" class="h-full w-full max-w-full"></video>
        {:else if media.mimeType?.startsWith("image/")}
            <img src="/i/{media.filename}" alt="" loading="lazy" class="h-full w-full max-w-full" />
        {:else}
            <div class="flex h-full w-full items-center justify-center">
                <span class="text-secondary">No preview available.</span>
            </div>
        {/if}
    </a>
    <div class="px-4 py-[0.85rem]">
        <p class="overflow-hidden text-sm font-semibold text-nowrap text-ellipsis" title={media.name}>
            {media.name}
        </p>
        <span class="text-xs text-secondary">
            {formatter.format(media.createdAt)} &middot; {helpers.formatBytes(media.size)}
        </span>
        <br />
        {#if media.size < Number(MEDIA_MAX_PERM_SIZE)}
            <button
                class="cursor-default rounded-sm bg-success-bg px-2 py-1 text-xs font-semibold text-success uppercase"
            >
                Permanent
            </button>
        {:else}
            <button
                class="cursor-default rounded-sm bg-warning-bg px-2 py-1 text-xs font-semibold text-warning uppercase"
            >
                Temporary
            </button>
        {/if}
        <a href="/i/{media.filename}" target="_blank" class="font-mono text-sm break-all text-accent hover:underline">
            /i/{media.filename}
        </a>
        {#if adminView}
            <form
                action="?/delete"
                method="POST"
                enctype="multipart/form-data"
                class="mt-2 flex items-center text-xs text-secondary"
                {@attach enhance()}
            >
                <input type="hidden" name="target" value={media.filename} />
                <div class="flex items-center gap-1">
                    <img
                        src="https://cdn.discordapp.com/avatars/{media.discordId}/{media.avatar}.webp"
                        alt=""
                        class="h-6 w-6 rounded-full"
                    />
                    <span>{media.username}</span>
                </div>
                <div class="flex-1"></div>
                <button
                    type="submit"
                    class="btn-darken rounded-sm bg-danger-bg px-2 py-1 text-xs font-semibold text-danger"
                >
                    <Trash size={20} />
                </button>
            </form>
        {/if}
    </div>
</div>

<style>
    .upload-card {
        transition:
            border-color 0.15s,
            transform 0.15s;
    }

    .upload-card:hover {
        transform: translateY(-0.125rem);
    }
</style>
