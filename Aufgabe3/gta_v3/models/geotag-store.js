// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore{

    #geotags = [];

    addGeoTag(geotag) {
        this.#geotags.push(geotag);
    }

    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter((tag) => tag.name !== name);
    }

    getNearbyGeoTags(latitude, longitude, radius) {
        return this.#geotags.filter(
            (tag) => distanceKm(latitude, longitude, tag.latitude, tag.longitude) <= radius
        );
    }

    searchNearbyGeoTags(latitude, longitude, keyword, radius) {
        const term = keyword.toLowerCase();
        return this.getNearbyGeoTags(latitude, longitude, radius).filter(
            (tag) => tag.name.toLowerCase().includes(term)
                || tag.hashtag.toLowerCase().includes(term)
        );
    }

}

/**
 * Distance between two coordinates in kilometers (haversine formula).
 */
const distanceKm = (lat1, lon1, lat2, lon2) => {
    const toRad = (deg) => deg * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2
        + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
};

module.exports = InMemoryGeoTagStore
