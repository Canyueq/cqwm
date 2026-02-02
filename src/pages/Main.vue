<template>
  <el-container>
    <el-header>
      <head-bar />
    </el-header>
    <el-container>
      <el-aisder> <aside-bar /> </el-aisder>
      <el-mian>
        <router-view />
      </el-mian>
    </el-container>
  </el-container>
</template>
<script lang="ts" setup>
import AsideBar from "../components/aisde.vue";
import HeadBar from "../components/head.vue";
</script>
<style scoped></style>
