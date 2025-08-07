const { meetAction } = require("./action");
const { meetApi } = require("./api");
const { meetAudio } = require("./audio");
const { meetAutomate } = require("./automate");
const { meetDoc } = require("./doc");
const { meetGraph } = require("./graph");
const { meetGym } = require("./gym");
const { meetUbi } = require("./ubi");
const { meetImage } = require("./image");
const { meetOnline } = require("./online");
const { meetOther } = require("./other");
const { meetTable } = require("./table");
const { meetExitAgent } = require("./exitAgent");

const { meetAddItem } = require("./addItem");
const { meetDeleteItem } = require("./deleteItem");
const { meetEditItem } = require("./editItem");
const { meetSearchItem } = require("./searchItem");
const { meetApp } = require("./app");
const { meetScraping } = require("./scraping");

module.exports = {
    meetAction,
    meetApi,
    meetApp,
    meetExitAgent,
    meetAudio,
    meetAutomate,
    meetDoc,
    meetGraph,
    meetGym,
    meetImage,
    meetOnline,
    meetScraping,
    meetOther,
    meetTable,
    meetAddItem,
    meetDeleteItem,
    meetEditItem,
    meetSearchItem,
    meetApp,
}