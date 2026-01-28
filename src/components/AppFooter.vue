<template>
  <footer class="footer">
    <div class="inner">
      <div class="left">
        <div class="dot" />
        <div class="text">
          <div class="line">Gold Calculator</div>
          <div class="sub">Purity rates + design charges are configurable.</div>
        </div>
      </div>

      <div class="right">
        <small>Gold Bar</small>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.footer {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(11, 18, 32, 0.55);
}
.inner {
  max-width: 1040px;
  margin: 0 auto;
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: var(--muted);
}
.left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--goldA), var(--goldB));
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.12);
}
.text {
  min-width: 0;
}
.line {
  font-weight: 800;
  color: var(--text);
}
.sub {
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.right {
  font-size: 12px;
  white-space: nowrap;
}
</style>

