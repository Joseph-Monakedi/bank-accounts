export function themeFactory() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'light';
  } else if (hour < 18) {
    return 'dark';
  } else {
    return 'neon';
  }
}