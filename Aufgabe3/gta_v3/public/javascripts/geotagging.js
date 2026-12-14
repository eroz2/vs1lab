// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
var GEOLOCATION_API = {
    getCurrentPosition: function(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;


/**
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
    const taggingLatitude = document.getElementById("latitude");
    const taggingLongitude = document.getElementById("longitude");
    const discoveryLatitude = document.getElementById("discoveryLatitude");
    const discoveryLongitude = document.getElementById("discoveryLongitude");

    const tags = JSON.parse( document.getElementById("map").getAttribute("data-tags") );

    const mapManager = new MapManager();

    
    if (taggingLatitude.value === "" || taggingLongitude === "" || discoveryLatitude === "" || discoveryLongitude === "") {
        LocationHelper.findLocation((helper) => {
            const latitude = helper.latitude;
            const longitude = helper.longitude;

            // Update form coordinates
            taggingLatitude.value = latitude;
            taggingLongitude.value = longitude;
            discoveryLatitude.value = latitude;
            discoveryLongitude.value = longitude;
            
            mapManager.initMap(latitude, longitude);
            mapManager.updateMarkers(latitude, longitude, tags);

        });
    } else {
            mapManager.initMap(taggingLatitude.value, taggingLongitude.value);
            mapManager.updateMarkers(taggingLatitude.value, taggingLongitude.value, tags);
    }

    // Remove <img> and <span> element
            console.log(`Removing map <img> and <span> element...`);
            document.querySelector(".discovery__map img")?.remove();
            document.querySelector(".discovery__map span")?.remove();
    
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});


