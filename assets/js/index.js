var parent = document.getElementById("parent");
var sections = Array.from(document.querySelectorAll("div section"));
var buttons = Array.from(document.querySelectorAll("nav a"));
var planets = Array.from(document.querySelectorAll(".planet-card"));

async function getData() {
    var res = await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic");
    if (!res.ok) {
    throw new Error("fail to getData: " + res.status);
    }
    return await res.json();
}

async function display() {
    try {
    var data = await getData();
    var wrapper = "";

    wrapper = `
                <div class="max-w-7xl mx-auto">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                        <div>
                            <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
                            Today in Space
                            </h2>
                            <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
                            Astronomy Picture of the Day - ${data[0].date}
                            </p>
                        </div>
                        <div class="flex items-center space-x-2 md:space-x-3">
                            <label for="apod-date-input" class="date-input-wrapper">
                            <input type="date" id="apod-date-input" class="custom-date-input" value="${data[0].date}" max=""
                            min="1995-06-16" />
                            <span class="text-sm">${data[0].date}</span>
                            </label>
                            <button id="load-date-btn"
                            class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2">
                            <i class="fas fa-search"></i>
                            <span class="hidden sm:inline">Load</span>
                            </button>
                            <button id="today-apod-btn"
                            class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm">
                            Today
                            </button>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                        <div class="xl:col-span-2">
                            <div id="apod-image-container"
                                class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
                                <div id="apod-loading" class="text-center hidden">
                                    <i class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"></i>
                                    <p class="text-slate-400">Loading today's image...</p>
                                </div>
                                <img id="apod-image" class="w-full h-full object-cover"
                                    src="${data[0].hdurl}" alt="${data[0].alt}" />
                                <div
                                    class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div class="absolute bottom-6 left-6 right-6">
                                        <button
                                            class="w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors">
                                            <i class="fas fa-expand mr-2"></i>View Full Resolution
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="space-y-4 md:space-y-6">
                            <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
                                <h3 id="apod-title" class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">
                                    ${data[0].title}
                                </h3>
                                <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
                                    <span id="apod-date-detail"><i class="far fa-calendar mr-2"></i>${data[0].date}</span>
                                </div>
                                <p id="apod-explanation" class="text-slate-300 leading-relaxed mb-4">
                                ${data[0].explanation}
                                </p>
                                <div id="apod-copyright" class="text-xs text-slate-400 italic mb-4">
                                    ${data[0].copyright}
                                </div>
                            </div>
                            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                                <h4 class="font-semibold mb-3 flex items-center">
                                    <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                                    Image Details
                                </h4>
                                <div class="space-y-3 text-sm">
                                    <div class="flex justify-between">
                                        <span class="text-slate-400">Date</span>
                                        <span id="apod-date-info" class="font-medium">${data[0].date}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-slate-400">Media Type</span>
                                        <span id="apod-media-type" class="font-medium">${data[0].media_type}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-slate-400">Source</span>
                                        <span class="font-medium">NASA APOD</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
    document.getElementById("today-in-space").innerHTML = wrapper;
    } catch (error) {
    console.log("handle ERROR", error.message);
    }
    var dateInput = document.getElementById("apod-date-input");

    console.log(dateInput.value);
}
display();

function switchSections() {
    for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('bg-blue-500/10')
            buttons[i].classList.remove('text-blue-400')
        }
        buttons[i].classList.add('bg-blue-500/10');
        buttons[i].classList.remove('text-slate-300');
        buttons[i].classList.add('text-blue-400');
        var id = buttons[i].getAttribute("data-section");
        for (var a = 0; a < sections.length; a++) {
        sections[a].classList.add("hidden");
        }
        document.getElementById(id).classList.remove("hidden");
    });
    }
}
switchSections();

async function getLaunchingMissilesData() {
    var res = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?format=json&limit=10",
    );
    if (!res.ok) {
    throw new Error("fail to getData: " + res.status);
    }
    return await res.json();
}

async function launchingMissiles() {
    try {
    var result = await getLaunchingMissilesData();
    var data = result.results;
    var staticWrapper = "";
    staticWrapper = `
                    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-3 mb-4">
                            <span
                                class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                                <i class="fas fa-star"></i>
                                Featured Launch
                            </span>
                            <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                                Go
                            </span>
                        </div>
                        <h3 class="text-3xl font-bold mb-3 leading-tight">
                            ${data[0].name}
                        </h3>
                        <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                            <div class="flex items-center gap-2">
                                <i class="fas fa-building"></i>
                                <span>SpaceX</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <i class="fas fa-rocket"></i>
                                <span>Starship</span>
                            </div>
                        </div>
                        <div class="grid xl:grid-cols-2 gap-4 mb-6">
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i class="fas fa-calendar"></i>
                                    Launch Date
                                </p>
                                <p class="font-semibold">${data[0].net.split("T")[0]}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i class="fas fa-clock"></i>
                                    Launch Time
                                </p>
                                <p class="font-semibold">${data[0].net.split("T")[1].slice(0, 5)} PM UTC</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i class="fas fa-map-marker-alt"></i>
                                    Location
                                </p>
                                <p class="font-semibold text-sm">${data[0].pad.location.name}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i class="fas fa-globe"></i>
                                    Country
                                </p>
                                <p class="font-semibold">${data[0].pad.location.country.name}</p>
                            </div>
                        </div>
                        <p class="text-slate-300 leading-relaxed mb-6">
                            ${data[0].mission.description}
                        </p>
                    </div>
                    <div class="flex flex-col md:flex-row gap-3">
                        <button
                            class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                            <i class="fas fa-info-circle"></i>
                            View Full Details
                        </button>
                        <div class="icons self-end md:self-center">
                            <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                                <i class="far fa-heart"></i>
                            </button>
                            <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                                <i class="fas fa-bell"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="relative">
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                        <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                            <img class="w-full h-full object-cover" src="${data[0].image.image_url}" alt="${data[0].image.name}">
                        </div>
                        <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent">
                        </div>
                    </div>
                </div>
            </div>
            </div>
            `;
    var lunchCard = "";
    for (let i = 1; i < 10; i++) {
        lunchCard += `
                        <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                    <img class="w-full h-full object-cover" src="${data[i].image.image_url}" alt="${data[i].image.name}">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            ${data[i].status.abbrev}
                        </span>
                    </div>
                </div>
                <div class="p-5">
                    <div class="mb-3">
                        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                            ${data[i].name} </h4>
                        <p class="text-sm text-slate-400 flex items-center gap-2">
                            <i class="fas fa-building text-xs"></i>
                            ${data[i].launch_service_provider.name}
                        </p>
                    </div>
                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-calendar text-slate-500 w-4"></i>
                            <span class="text-slate-300">${data[i].net.split("T")[1].slice(0, 5)}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-clock text-slate-500 w-4"></i>
                            <span class="text-slate-300">${data[i].net.split("T")[1].slice(0, 5)} UTC</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-rocket text-slate-500 w-4"></i>
                            <span class="text-slate-300">${data[i].rocket.configuration.name}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                            <span class="text-slate-300 line-clamp-1">${data[i].pad.location.name}</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                        <button
                            class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                            Details
                        </button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
            `;
    }
    document.getElementById("featured-launch").innerHTML = staticWrapper;
    document.getElementById("launches-grid").innerHTML = lunchCard;
    } catch (error) {
    console.log("handle ERROR", error.message);
    }
}

launchingMissiles();

async function getPlanetsData() {
    let res = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    if (!res.ok) {
    throw new Error("fail to getData: " + res.status);
    }
    return await res.json();
}
async function displayPlanetsData() {
    var result = await getPlanetsData();
    var data = result.bodies;
    for (let i = 0; i < planets.length; i++) {
    planets[i].addEventListener("click", function () {
        let myPlanet = planets[i].getAttribute("data-planet-id");
        let wrapper = "";
        for (let h = 0; h < data.length; h++) {
        if (data[h].id == myPlanet) {
            var moonsCount = 0;
            if (data[h].moons !== null) {
            moonsCount = data[h].moons.length;
            }

            var discoverer = data[h].discoveredBy;
            if (discoverer === "") {
            discoverer = "Known since antiquity";
            }

            var discDate = data[h].discoveryDate;
            if (discDate === "") {
            discDate = "Ancient";
            }

            var temp = "N/A";
            if (data[h].avgTemp !== 0) {
            temp = (data[h].avgTemp - 273.15).toFixed(0) + "°C";
            }
            wrapper = `
                                <div class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
                        <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
                            <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                                <img id="planet-detail-image" class="w-full h-full object-contain"
                                    src="${data[h].image}"
                                    alt="earth planet detailed realistic render with clouds and continents" />
                            </div>
                            <div class="flex-1">
                                <div class="flex items-center justify-between mb-3 md:mb-4">
                                    <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                                        ${data[h].englishName}
                                    </h3>
                                    <button
                                        class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                                        <i class="far fa-heart"></i>
                                    </button>
                                </div>
                                <p id="planet-detail-description"
                                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                                    ${data[h].description}
                                </p>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                            <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-ruler text-xs"></i>
                                    <span class="text-xs">Semimajor Axis</span>
                                </p>
                                <p id="planet-distance" class="text-sm md:text-lg font-semibold">
                                    ${(data[h].semimajorAxis / 1000000).toFixed(1)}M km
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-circle"></i>
                                    Mean Radius
                                </p>
                                <p id="planet-radius" class="text-lg font-semibold">
                                    ${Math.round(data[h].meanRadius)} km
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-weight"></i>
                                    Mass
                                </p>
                                <p id="planet-mass" class="text-lg font-semibold">
                                    ${data[h].mass.massValue} × 10^${data[h].mass.massExponent} kg
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-compress"></i>
                                    Density
                                </p>
                                <p id="planet-density" class="text-lg font-semibold">
                                    ${data[h].density.toFixed(2)} g/cm³
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-sync-alt"></i>
                                    Orbital Period
                                </p>
                                <p id="planet-orbital-period" class="text-lg font-semibold">
                                    ${data[h].sideralOrbit.toFixed(2)} days
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-redo"></i>
                                    Rotation Period
                                </p>
                                <p id="planet-rotation" class="text-lg font-semibold">
                                    ${Math.abs(data[h].sideralRotation).toFixed(2)} hours
                                </p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-moon"></i>
                                    Moons
                                </p>
                                <p id="planet-moons" class="text-lg font-semibold">${moonsCount}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-lg p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                                    <i class="fas fa-arrows-alt-v"></i>
                                    Gravity
                                </p>
                                <p id="planet-gravity" class="text-lg font-semibold">
                                    ${data[h].gravity.toFixed(2)} m/s²
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="space-y-6">
                        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                            <h4 class="font-semibold mb-4 flex items-center">
                                <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                                Discovery Info
                            </h4>
                            <div class="space-y-3 text-sm">
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Discovered By</span>
                                    <span id="planet-discoverer" class="font-semibold text-right">${discoverer}</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Discovery Date</span>
                                    <span id="planet-discovery-date" class="font-semibold">${discDate}</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Body Type</span>
                                    <span id="planet-body-type" class="font-semibold">${data[h].bodyType}</span>
                                </div>
                                <div class="flex justify-between items-center py-2">
                                    <span class="text-slate-400">Volume</span>
                                    <span id="planet-volume" class="font-semibold">${data[h].vol.volValue} × 10^${data[h].vol.volExponent} km³</span>
                                </div>
                            </div>
                        </div>
                        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                            <h4 class="font-semibold mb-4 flex items-center">
                                <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                                Quick Facts
                            </h4>
                            <ul id="planet-facts" class="space-y-3 text-sm">
                                <li class="flex items-start">
                                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                                    <span class="text-slate-300">Mass: ${data[h].mass.massValue} × 10^${data[h].mass.massExponent} kg</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                                    <span class="text-slate-300">Surface gravity: ${data[h].gravity} m/s²</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                                    <span class="text-slate-300">Density: ${data[h].density} g/cm³</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                                    <span class="text-slate-300">Axial tilt: ${data[h].axialTilt}°</span>
                                </li>
                            </ul>
                        </div>
                        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                            <h4 class="font-semibold mb-4 flex items-center">
                                <i class="fas fa-satellite text-blue-400 mr-2"></i>
                                Orbital Characteristics
                            </h4>
                            <div class="space-y-3 text-sm">
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Perihelion</span>
                                    <span id="planet-perihelion" class="font-semibold">${(data[h].perihelion / 1000000).toFixed(1)}M km</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Aphelion</span>
                                    <span id="planet-aphelion" class="font-semibold">${(data[h].aphelion / 1000000).toFixed(1)}M km</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Eccentricity</span>
                                    <span id="planet-eccentricity" class="font-semibold">${data[h].eccentricity}</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Inclination</span>
                                    <span id="planet-inclination" class="font-semibold">${data[h].inclination.toFixed(2)}°</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Axial Tilt</span>
                                    <span id="planet-axial-tilt" class="font-semibold">${data[h].axialTilt.toFixed(2)}°</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                                    <span class="text-slate-400">Avg Temperature</span>
                                    <span id="planet-temp" class="font-semibold">${temp}</span>
                                </div>
                                <div class="flex justify-between items-center py-2">
                                    <span class="text-slate-400">Escape Velocity</span>
                                    <span id="planet-escape" class="font-semibold">${(data[h].escape / 1000).toFixed(1)} km/s</span>
                                </div>
                            </div>
                        </div>
                        <button
                            class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
                            <i class="fas fa-book mr-2"></i>Learn More
                        </button>
                    </div>
            `
            document.getElementById("planetsWrapper").innerHTML = wrapper;
        }
        }
    });
    }
}
displayPlanetsData();