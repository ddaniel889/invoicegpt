const path = require("path");
const fs = require("fs");

const webpush = require("web-push");

const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: "SCW8EPCVF1YTQXK0AC7P",
  secretAccessKey: "cd4ea464-15e8-4baf-848d-8db28cd880cf",
  endpoint: "https://s3.fr-par.scw.cloud",
  s3ForcePathStyle: true,
});


const nodemailer = require("nodemailer");
const nano = require("nano")("http://admin:1234@127.0.0.1:5984");

const { sendOtpEmail, sendWelcomeEmail } = require("../services/email");
const { v4: uuidv4 } = require("uuid");

const { connectDB } = require("./utils");
const jwt = require("jsonwebtoken");


const { sendRecoveryCode } = require("../services/email");


const { catchedAsync } = require("../utils/err");
const { sendEmail, getTemplate } = require("../services/email");
const { log } = require("console");


const { languageToLan } = require("../services/gpt-meet");


const test = () => {
    try {
        
    } catch (error) {
        
    }
}

module.exports = {
    test
//   getDB: catchedAsync(getDB),
};
