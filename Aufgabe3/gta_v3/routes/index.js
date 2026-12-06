// File origin: VS1LAB A3

/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * Define module dependencies.
 */

const express = require('express');
const router = express.Router();

/**
 * The module "geotag" exports a class GeoTagStore. 
 * It represents geotags.
 * 
 * TODO: implement the module in the file "../models/geotag.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');

/**
 * The module "geotag-store" exports a class GeoTagStore. 
 * It provides an in-memory store for geotag objects.
 * 
 * TODO: implement the module in the file "../models/geotag-store.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');

const GeoTagExamples = require('../models/geotag-examples');

const store = new GeoTagStore();
const SEARCH_RADIUS = 5;
/*
GeoTagExamples.tagList.forEach(([name, latitude, longitude, hashtag]) => {
    store.addGeoTag(new GeoTag(name, latitude, longitude, hashtag));
});
*/
/**
 * Route '/' for HTTP 'GET' requests.
 * (https://expressjs.com/en/4x/api/application/#appget)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */

router.get('/', (req, res) => {
    res.render('index', {
        taglist: [],
        latitude: '',
        longitude: ''
    });
});

/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the tagging form in the body.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags 
 * by radius around a given location.
 */

router.post('/tagging', (req, res) => {
    const name = req.body.name;
    const latitude = Number(req.body.latitude);
    const longitude = Number(req.body.longitude);
    const hashtag = req.body.hashtag;

    const tag = new GeoTag(name, latitude, longitude, hashtag);

    store.addGeoTag(tag);

    const taglist = store.getNearbyGeoTags(
        latitude, longitude, SEARCH_RADIUS
    );

    res.render('index', {
        taglist,
        latitude,
        longitude
    });
});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain 
 * the term as a part of their names or hashtags. 
 * To this end, "GeoTagStore" provides methods to search geotags 
 * by radius and keyword.
 */

router.post('/discovery', (req, res) => {
    const latitude = Number(req.body.latitude);
    const longitude = Number(req.body.longitude);
    const keyword = req.body.searchterm || '';

    let taglist;

    if (keyword.trim() === '') {
        taglist = store.getNearbyGeoTags(
            latitude, longitude, SEARCH_RADIUS
        );
    } else {
        taglist = store.searchNearbyGeoTags(
            latitude, longitude, keyword.trim(), SEARCH_RADIUS
        );
    }

    res.render('index', {
        taglist,
        latitude,
        longitude
    });
});

module.exports = router;
