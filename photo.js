// pair photo
const galleryJsonString = [];

// loop
for (let i = 1; i <= 16; i++) {
      if (i <= 37) {
            galleryJsonString.push({
                  id: i,
                  url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
                  description: `Sanggar Sri Budaya @SanggarSribudaya`,
            });
      } else {
            galleryJsonString.push({
                  id: i,
                  url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
                  description: `Sanggar Sri Budaya @SanggarSribudaya`,
            });
      }
}
for (let i = 16; i <= 36; i++) {
      if (i <= 36) {
            galleryJsonString.push({
                  id: i,
                  url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
                  description: `Congrats Graduate Adinda Puspa Jingga`,
            });
      } else {
            galleryJsonString.push({
                  id: i,
                  url: `./source/gallery/webp/semesta${String(i).padStart(2, "0")}.webp`,
                  description: `Congrats Graduate Adinda Puspa Jingga`,
            });
      }
}
console.log(galleryJsonString);
