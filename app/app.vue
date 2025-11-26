<script lang="ts" setup>


async function init() {
  try {
    const request = await fetch('/api/hello', { method: 'GET' });
    console.log(request);

  } catch (error) {
    console.log('init', error);
    throw error;
  };
};


await init();
</script>

<template>
  <div>hi</div>
</template>


<style>
body {
  color: white;
  background: black;
}
</style>