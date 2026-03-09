<template>
  <div>
    <h1>Hello Vue1111</h1>
  </div>
</template>

<script>
console.log("process.env.MIAOMA", process.env.MIAOMA);

fetch("/api/hello")
  .then((res) => res.text())
  .then((text) => console.log(text));
</script>
