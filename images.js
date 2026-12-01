const imageNames = [
  ...Array.from({ length: 20 }, (_, index) => `IMG_${6826 + index}.JPG`),
  ...Array.from({ length: 22 }, (_, index) => `IMG_${6848 + index}.JPG`)
];
const selectionStorageKey = 'selectedImages_v3';
const musicTracks = [1, 3, 5, 7, 9];
const images = imageNames.map((name, index) => ({
  name,
  path: `img/Select/${name}`,
  number: index + 1,
  music: `music/track${musicTracks[index % musicTracks.length]}.mp3`
}));
