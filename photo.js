// pair photo
const galleryJsonString = [];
const galleryDownload = [];
// loop
function getGalleryDimensions(i) {
      if (i <= 16) {
            const isPortrait = [3, 11, 12, 13].includes(i);

            return isPortrait
                  ? { width: 1365, height: 2048 }
                  : { width: 2048, height: 1365 };
      }

      const specialDimensions = {
            21: [3342, 5940],
            25: [3180, 5652],
            28: [3319, 5899],
            34: [3324, 5907],
            35: [3292, 5850],
      };

      const [width, height] = specialDimensions[i] ?? [3376, 6000];

      return { width, height };
}
for (let i = 1; i <= 16; i++) {
      galleryJsonString.push({
            id: i,
            url: `./source/gallery/webp-optimized/semesta${String(i).padStart(2, "0")}.webp`,
            description: `Sanggar Sri Budaya @SanggarSribudaya`,
            ...getGalleryDimensions(i),
      });
      galleryDownload.push(
            `./source/gallery/semesta${String(i).padStart(2, "0")}.JPG`,
      );
}
for (let i = 17; i <= 36; i++) {
      galleryJsonString.push({
            id: i,
            url: `./source/gallery/webp-optimized/semesta${String(i).padStart(2, "0")}.webp`,
            description: `Congrats Graduate Adinda Puspa Jingga`,
            ...getGalleryDimensions(i),
      });
      galleryDownload.push(
            `./source/gallery/semesta${String(i).padStart(2, "0")}.jpg`,
      );
}
