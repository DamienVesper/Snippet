<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    const { error } = $props();
</script>

<main class="text-center text-white">
    <h1 class="mt-5 text-8xl font-bold">{error.status}</h1>
    <h3 class="text-xl">{error.message}</h3>
</main>
