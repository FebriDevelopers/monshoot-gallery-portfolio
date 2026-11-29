// pair photo
const galleryJsonString = [];
const galleryDownload = [];
// loop
for (let i = 1; i <= 16; i++) {
      galleryJsonString.push({
            id: i,
            url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
            description: `Sanggar Sri Budaya @SanggarSribudaya`,
      });
      galleryDownload.push(
            `./source/gallery/semesta${String(i).padStart(2, "0")}.JPG`,
      );
}
for (let i = 16; i <= 36; i++) {
      galleryJsonString.push({
            id: i,
            url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
            description: `Congrats Graduate Adinda Puspa Jingga`,
      });
      galleryDownload.push(
            `./source/gallery/semesta${String(i).padStart(2, "0")}.jpg`,
      );
}
