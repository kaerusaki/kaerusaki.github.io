/* ===== ФОТО ВВЕРХУ САЙТА =====
   Чтобы заменить фото, положите файл рядом с index.html и впишите его имя в image.
   caption — подпись под фото. Порядок: 1–3 слева сверху вниз, 4–6 справа. */
const TOP_PHOTOS = [
  { image: "Pozhva.jpg",              caption: "Камское водохранилище у Пожвы" },
  { image: "Pozhvinsky_plant-1.jpg",  caption: "Корпуса старого завода" },
  { image: "h-1797.jpg",              caption: "Старая заводская плотина" },
  { image: "OCDMpw_nVe4.jpg",         caption: "Свято-Троицкая церковь" },
  { image: "4.12.jpg",                caption: "Дом заводовладельца" },
  { image: "knz-sad.jpg",             caption: "Княжеский сад" }
];

document.querySelectorAll(".about-photo").forEach((figure, i) => {
  const photo = TOP_PHOTOS[i];
  if (!photo) return;
  const img = figure.querySelector("img");
  img.src = photo.image;
  img.alt = photo.caption;
  figure.querySelector("figcaption").textContent = photo.caption;
});

const PLACES = [
  {
    id: "pozhva",
    name: "Пожва",
    year: "1754",
    type: "Исторический центр",
    coordinates: [59.08655, 56.07832],
    description: "Посёлок на берегу Камского водохранилища. Официальным годом основания считается 1754 год. История Пожвы тесно связана с Пожевским заводом.",
    image: "Pozhva.jpg",
    imageCaption: "Кама. Вид на водохранилище"
  },
  {
    id: "zavod",
    name: "Пожевской завод",
    year: "1754–1950-е",
    type: "Промышленное наследие",
    coordinates: [59.0858, 56.0759],
    description: "В 1754 году было разрешено строительство чугуноплавильного и железоделательного завода. В 1756 году завод начал работать. Здесь впервые в России проводили опыты по пудлингованию железа, а в 1817 году построили первые камские пароходы.",
    image: "Pozhvinsky_plant-1.jpg",
    imageCaption: "Металлургическое производство"
  },
  {
    id: "church",
    name: "Свято-Троицкая церковь",
    year: "1847–1865",
    type: "Памятник архитектуры",
    coordinates: [59.087096, 56.082867],
    description: "Каменный храм строился на средства Александра Всеволодовича Всеволожского. Закладка — 1847 год, освящение — 1865 год. Один из немногих сохранившихся в крае образцов культовой архитектуры середины XIX века в формах зрелого классицизма. Адрес: ул. Советская, 14.",
    image: "OCDMpw_nVe4.jpg",
    imageCaption: "Православный храм"
  },
  {
    id: "house",
    name: "Дом заводовладельца",
    year: "1810",
    type: "История Всеволожских",
    coordinates: [59.086104, 56.081279],
    description: "Построен в 1810 году по проекту петербургского архитектора П. Д. Шретера как имение Всеволода Андреевича Всеволожского. В 1900–1917 годах здесь жил князь С. Е. Львов. После национализации — исполком поссовета, затем санаторий-профилакторий. В июне 2013 года в особняке случился пожар, его дальнейшая судьба не определена.",
    image: "4.12.jpg",
    imageCaption: "Усадебный дом"
  },
  {
    id: "dam",
    name: "Старая заводская плотина",
    year: "1754–1756",
    type: "Инженерное наследие",
    coordinates: [59.083013, 56.080118],
    description: "Основное сооружение завода, создававшее пруд — источник энергии для всех производств. Построена в середине XVIII века по проекту плотинного подмастерья Ермакова. Пожевская плотина — самая длинная на Урале. Сохранилась лишь одна из трёх, наиболее старая.",
    image: "h-1797.jpg",
    imageCaption: "Плотина и вода"
  },
  {
    id: "zone",
    name: "Зона старого заводского комплекса",
    year: "1950-е",
    type: "Память о старой Пожве",
    coordinates: [59.0808, 56.0695],
    description: "После создания Камского водохранилища территория старого промышленного комплекса и окружающий ландшафт были существенно изменены. В 1954 году завод демонтировали.",
    image: "f2hamdsxjk021f399d.webp",
    imageCaption: "Изменённый ландшафт"
  },
  {
    id: "domna",
    name: "Корпуса доменных цехов",
    year: "1810",
    type: "Промышленное наследие",
    coordinates: [59.083921, 56.080378],
    description: "Сохранившийся корпус доменных цехов на левом берегу реки. Доменная печь Пожевского завода в первой четверти XIX века была самой крупной древесноугольной печью в Европе: здесь отливали ядра и бомбы для русской армии. С 1954 года здание передано под поселковый Дом культуры. Адрес: ул. Советская, 8.",
    image: "6563a4740686d38fde09c0475a9a50bd.webp",
    imageCaption: "Корпус доменного цеха"
  },
  {
    id: "manager",
    name: "Дом заводоуправляющего",
    year: "XIX век",
    type: "Историческое здание",
    coordinates: [59.087151, 56.079176],
    description: "Здесь находился дом управляющего заводом, в котором останавливались именитые гости Пожвы: М. Е. Салтыков-Щедрин, Надежда Дурова, П. П. Свиньин, П. И. Мельников-Печорский. Сейчас в здании — детский сад «Берёзка».",
    image: "dom-uprav.jpg",
    imageCaption: "Историческое здание"
  },
  {
    id: "school",
    name: "Двухклассное мужское училище",
    year: "1893",
    type: "Образование и культура",
    coordinates: [59.0870, 56.0818],
    description: "Построено в 1893 году. С 1901 года в одной из комнат размещалась народная библиотека, в 1908 году училище стало женской школой. С 1987 года здесь находится Дом творчества юных с небольшим зоопарком.",
    image: "muz-uchil.jpg",
    imageCaption: "Здание училища"
  },
  {
    id: "garden",
    name: "Княжеский сад",
    year: "1824",
    type: "Парковое наследие",
    coordinates: [59.086445, 56.082051],
    description: "Сад при имении заводовладельца, основанный в 1824 году. До наших дней сохранились вековые липы и кедры. Сейчас восстанавливается силами местных жителей: высаживают молодые деревья, восстанавливают рябиновую аллею.",
    image: "knz-sad.jpg",
    imageCaption: "Старинный парк"
  },
  {
    id: "museum",
    name: "Заводской краеведческий музей",
    year: "2001",
    type: "Музей",
    coordinates: [59.084582, 56.080614],
    description: "Музей основан в 2001 году. Экспонаты собирали по заброшенным домам, на месте затопления старого завода и у местных жителей. В коллекции — окаменелости Пермского моря, скелет носорога, кости мамонта и бизона, орудия палеолита, средневековое оружие и украшения, монеты и предметы быта. Адрес: ул. Советская, 12.",
    image: "Muzey-1.jpg",
    imageCaption: "Музейная экспозиция"
  }
];

const POZHVA = [59.08655, 56.07832];

/* --- Инициализация карты --- */
const map = L.map("map", {
  zoomControl: true,
  dragging: true,
  touchZoom: true,
  scrollWheelZoom: true,
  doubleClickZoom: true,
  boxZoom: true,
  keyboard: true,
  tap: true
}).setView(POZHVA, 14);

/* --- Подложки: спутник (по умолчанию) и схема --- */
const satellite = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 19, maxNativeZoom: 17, attribution: "Снимки © Esri" }
).addTo(map);

const layers = { "Спутник": satellite };

/* interactive:false — мышь остаётся у Leaflet */
if (L.maplibreGL) {
  layers["Схема"] = L.maplibreGL({
    style: "https://tiles.openfreemap.org/styles/liberty",
    interactive: false,
    attribution: 'OpenFreeMap © OpenMapTiles · Data from OpenStreetMap'
  });
}
L.control.layers(layers, null, { collapsed: false }).addTo(map);

window.addEventListener("load", () => map.invalidateSize());
window.addEventListener("resize", () => map.invalidateSize());

/* --- Иконка маркера --- */
const markerIcon = L.divIcon({
  className: "custom-pin",
  iconSize: [20, 20],
  iconAnchor: [10, 18],
  popupAnchor: [0, -18]
});

/* Режим правки: добавьте #edit в конец адреса и перезагрузите страницу.
   Перетащите метку и скопируйте новые координаты в PLACES. */
const EDIT = location.hash === "#edit";

/* --- Сборка попапа с картинкой --- */
function buildPopupHTML(place) {
  const img = place.image
    ? `<img class="popup-img" src="${place.image}" alt="${place.name}" loading="lazy"
         onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
       <div class="popup-img-fallback" style="display:none;">Нет изображения</div>`
    : `<div class="popup-img-fallback" style="display:flex;">Нет изображения</div>`;
  const caption = place.imageCaption
    ? `<figcaption class="popup-caption">${place.imageCaption}</figcaption>`
    : "";
  return `
    <div class="popup-body">
      <b>${place.name}</b><br>
      <small>${place.year} · ${place.type}</small>
      <figure class="popup-figure">
        <a class="popup-link" href="#info-${place.id}" title="Читать об этом месте">${img}</a>
        ${caption}
        <a class="popup-more" href="#info-${place.id}">Нажмите на фото, чтобы читать подробнее ↓</a>
      </figure>
      <p>${place.description}</p>
    </div>`;
}

/* --- Маркеры --- */
const markers = new Map();

PLACES.forEach((place, index) => {
  const marker = L.marker(place.coordinates, { icon: markerIcon, title: place.name, draggable: EDIT })
    .addTo(map)
    .bindPopup(buildPopupHTML(place), { maxWidth: 320 });
  marker.on("dragend", () => {
    const p = marker.getLatLng();
    place.coordinates = [+p.lat.toFixed(6), +p.lng.toFixed(6)];
    window.prompt(`${place.name}: скопируйте строку`, `coordinates: [${place.coordinates.join(", ")}],`);
  });
  markers.set(index, marker);
});

/* --- Карточки в сайдбаре --- */
const list = document.getElementById("place-list");

PLACES.forEach((place, index) => {
  const button = document.createElement("button");
  button.className = "place-card";
  const thumb = place.image
    ? `<span class="place-thumb"><img src="${place.image}" alt="${place.name}" loading="lazy"
         onerror="this.parentElement.classList.add('no-img')"></span>`
    : `<span class="place-thumb no-img"></span>`;
  button.innerHTML = `
    ${thumb}
    <span class="place-year">${place.year}</span>
    <strong>${place.name}</strong>
    <small>${place.type}</small>`;
  button.addEventListener("click", () => {
    map.flyTo(place.coordinates, 16, { duration: 1.1 });
    markers.get(index).openPopup();
    document.querySelectorAll(".place-card").forEach(x => x.classList.remove("active"));
    button.classList.add("active");
  });
  list.appendChild(button);
});