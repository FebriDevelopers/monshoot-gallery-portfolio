// File khusus penyimpanan data galeri
const galleryJsonString = [];

for (let i = 1; i <= 16; i++) {
      galleryData.push({
            id: i,
            url: `./source/gallery/P_Gallery_${String(i).padStart(2, "0")}.JPG`,
            description: "Sanggar Sri Budaya @SanggarSribudaya",
      });
}
for (let x = 1; x <= 10; x++) {
      galleryData.push({
            id: x,
            url: `./source/gallery/P_Gallery_${String(x).padStart(2, "0")}.jpg`,
            description: "Happy Graduate @AdindaPuspaJingga",
      });
}
