// element select
const gallery = document.getElementById("gallery");
const getPhotosBtn = document.getElementById("getPhotosBtn");
const photoCountInput = document.getElementById("Photono");
const error = document.getElementById("errormessage");

// Button click
getPhotosBtn.addEventListener("click", getPhotos);

function getPhotos() {
  // purano data clear garxa
  gallery.innerHTML = "";
  error.textContent = "";

  const number = Number(photoCountInput.value);

  // 0 dekhi 11 samma chai validate garxa
  if (number == 0 || number > 11) {
    error.textContent = "Number should be between 0 and 11";
    return;
  }

  // Loop to create photos
  for (let i = 0; i < number; i++) {
    const div = document.createElement("div");
    div.className = "photo";

    const img = document.createElement("img");

    img.src = `https://picsum.photos/300/200?random=${i + Date.now()}`;// Random image Picsum bata dinxa + i le chai different images aaos vanera herxa
    img.alt = "Random Photo";

    div.appendChild(img);
    gallery.appendChild(div);
  }
}
