export function getEmojiByMood(mood) {
  const emojis = ["😢", "😁", "😊", "😒", "😃", "😐", "😖", "😤", "😟", "😆"];
  let index = Math.floor(mood / 10) - 1;
  if (index === -1) index = 0;
  return emojis[index];
}
