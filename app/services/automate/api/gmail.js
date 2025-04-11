const { simpleParser } = require("mailparser");
const Imap = require("imap");

const { connectDB } = require("../../../controllers/utils");

// const { catchedAsync } = require("../../../utils/err");

// const { getImapConfig, connectToImap, openInbox, searchEmails } = require('../auth/gmail')


const allowedExtensions = ["jpg", "png", "webp", "pdf"];

const connectToImap = (config) => {
    return new Promise((resolve, reject) => {
        const imap = new Imap(config);

        imap.once("ready", () => resolve(imap));
        imap.once("error", (err) => {
            console.error("IMAP Connection Error ==>:", err);
            reject(err);
        });

        imap.connect();
    });
};

const openInbox = (imap) => {
    return new Promise((resolve, reject) => {
        imap.openBox("INBOX", true, (err, box) => {
            if (err) {
                console.error("Error opening INBOX:", err);
                reject(err);
            } else {
                resolve(box);
            }
        });
    });
};


const getImapConfig = (email, password) => {
    const domain = email.split("@")[1];

    let host, port;

    if (domain === "gmail.com") {
        host = "imap.gmail.com";
        port = 993;
    } else if (
        domain === "outlook.com" ||
        domain === "hotmail.com" ||
        domain === "live.com"
    ) {
        host = "imap-mail.outlook.com";
        port = 993;
    } else {
        host = "imap.gmail.com";
        port = 993;
    }

    return {
        user: email,
        password: password,
        host: host,
        port: port,
        tls: true,
        tlsOptions: {
            rejectUnauthorized: false,
        },
        authTimeout: 30000,
    };
};

// para el test del automate
const searchEmails = (imap, searchStrings) => {
    return new Promise((resolve, reject) => {
        const searchQuery = ["ALL"];

        if (Array.isArray(searchStrings) && searchStrings.length > 0) {
            let combinedConditions = [];
            searchStrings.forEach((searchString) => {
                combinedConditions.push(["SUBJECT", searchString]);
                combinedConditions.push(["TEXT", searchString]);
            });

            let query = combinedConditions.shift();
            while (combinedConditions.length > 0) {
                query = ["OR", query, combinedConditions.shift()];
            }

            searchQuery.push(query);
        }

        imap.search(searchQuery, (err, results) => {
            console.log('results', results)
            if (err) {
                console.error("Error searching emails:", err);
                reject(err);
                return;
            }


            if (!results || results.length === 0) {
                resolve([]);
                return;
            }

            const fetch = imap.fetch(results, { bodies: "", struct: true });
            const emails = [];
            const fetchPromises = [];

            fetch.on("message", (msg, seqno) => {
                const email = {
                    seqno,
                    attrs: null,
                    attachments: [],
                    subject: "",
                };

                const parserPromise = new Promise((resolveMessage, rejectMessage) => {
                    let rawMessage = "";

                    msg.on("body", (stream) => {
                        stream.on("data", (chunk) => {
                            rawMessage += chunk.toString("utf8");
                        });

                        stream.once("end", async () => {
                            try {
                                const parsed = await simpleParser(rawMessage);
                                email.ref = parsed.messageId
                                email.fromEmail = parsed.from.value || "";
                                email.toEmail = parsed.to.value || "";
                                email.subject = parsed.subject || "";
                                email.emailId = parsed.messageId;
                                email.url = `https://mail.google.com/mail/u/0/#search/rfc822msgid%3A${encodeURIComponent(
                                    parsed.messageId
                                )}`;


                                console.log('response 1234567', email)

                                /*
                                vamos a guardar el id del email que contiene ese attachment

                                estos attachments son pdfs, xls 

                                aqui no se guardara si no se mostrara en el componente que hizo carlos
                                en ese componente habrá un importar | ya importado

                                cuando le demos a importar se guardara en db_[userId]_docs, este docs se guardara la referencia del attachemnt
                                si el attachment existe aparecera como ya importado

                                por eso aqui es importante ver de los attachments cual es nuevo y cual ya ha sido usado
                                */



                                email.attachments = parsed.attachments
                                    .filter((att) =>
                                        allowedExtensions.includes(
                                            att.filename.split(".").pop().toLowerCase()
                                        )
                                    )
                                    .map((att) => {
                                        return {
                                            mimeType: att.contentType,
                                            filename: att.filename,
                                            buffer: att.content,
                                            size: att.size,
                                            emailId: parsed.messageId,
                                        };
                                    });




                                resolveMessage();
                            } catch (error) {
                                console.error("Error parsing email:", error);
                                rejectMessage(error);
                            }
                        });
                    });

                    msg.on("attributes", (attrs) => {
                        email.attrs = attrs;
                    });

                    msg.once("end", () => {
                        emails.push(email);
                    });
                });

                fetchPromises.push(parserPromise);
            });

            fetch.once("error", (err) => {
                console.error("Error fetching emails:", err);
                reject(err);
            });

            fetch.once("end", () => {
                Promise.all(fetchPromises)
                    .then(() => resolve(emails))
                    .catch(reject);
            });
        });
    });
};


const searchGmail = async (automation) => {
    console.log('automation', automation)
    // const dbAuth = await connectDB(`db_${id}_auth`);

    const imapConfig = getImapConfig(automation.selectedEmailConnection.email, automation.selectedEmailConnection.appPassword)
    const imap = await connectToImap(imapConfig)
    await openInbox(imap)

    // console.log('imap', imap)
    
    const searchStrings = [
        ...(Array.isArray(automation.inputValue) ? automation.inputValue : []),
        ...(Array.isArray(automation.filesArrayEmails) ? automation.filesArrayEmails : []),
        ...(Array.isArray(automation.filesArrayKeyWords) ? automation.filesArrayKeyWords : []),
        ...(Array.isArray(automation.filesArrayEmails) ? automation.filesArrayEmails : []),
        ...(Array.isArray(automation.selectedFileTypes) ? automation.selectedFileTypes : [])
    ]
    // const auth = await dbAuth.find({
    //     selector: { email: automation.docs[0].email, type: automation.docs[0].type }
    //   });

    const emails = await searchEmails(imap, searchStrings)

    return emails

    // return new Promise((resolve, reject) => {
    //     const searchQuery = ["ALL"];

    //     if (Array.isArray(searchStrings) && searchStrings.length > 0) {
    //         let combinedConditions = [];
    //         searchStrings.forEach((searchString) => {
    //             combinedConditions.push(["SUBJECT", searchString]);
    //             combinedConditions.push(["TEXT", searchString]);
    //         });

    //         let query = combinedConditions.shift();
    //         while (combinedConditions.length > 0) {
    //             query = ["OR", query, combinedConditions.shift()];
    //         }

    //         searchQuery.push(query);
    //     }

    //     imap.search(searchQuery, (err, results) => {
    //         if (err) {
    //             console.error("Error searching emails:", err);
    //             reject(err);
    //             return;
    //         }

    //         if (!results || results.length === 0) {
    //             resolve([]);
    //             return;
    //         }

    //         const fetch = imap.fetch(results, { bodies: "", struct: true });
    //         const emails = [];
    //         const fetchPromises = [];

    //         fetch.on("message", (msg, seqno) => {
    //             const email = {
    //                 seqno,
    //                 attrs: null,
    //                 attachments: [],
    //                 subject: "",
    //             };

    //             const parserPromise = new Promise((resolveMessage, rejectMessage) => {
    //                 let rawMessage = "";

    //                 msg.on("body", (stream) => {
    //                     stream.on("data", (chunk) => {
    //                         rawMessage += chunk.toString("utf8");
    //                     });

    //                     stream.once("end", async () => {
    //                         try {
    //                             const parsed = await simpleParser(rawMessage);
    //                             email.ref = parsed.messageId
    //                             email.fromEmail = parsed.from.value || "";
    //                             email.toEmail = parsed.to.value || "";
    //                             email.subject = parsed.subject || "";
    //                             email.emailId = parsed.messageId;
    //                             email.url = `https://mail.google.com/mail/u/0/#search/rfc822msgid%3A${encodeURIComponent(
    //                                 parsed.messageId
    //                             )}`;


    //                             const response = {
    //                                 success: true,
    //                                 message: "Transaction added successfully",
    //                             }

    //                             // const response = await addTransaction({
    //                             //   id: clientId,
    //                             //   transaction: email,
    //                             // })

    //                             console.log('response 1234567', response)



    //                             email.attachments = parsed.attachments
    //                                 .filter((att) =>
    //                                     allowedExtensions.includes(
    //                                         att.filename.split(".").pop().toLowerCase()
    //                                     )
    //                                 )
    //                                 .map((att) => {
    //                                     return {
    //                                         mimeType: att.contentType,
    //                                         filename: att.filename,
    //                                         buffer: att.content,
    //                                         size: att.size,
    //                                         emailId: parsed.messageId,
    //                                     };
    //                                 });




    //                             resolveMessage();
    //                         } catch (error) {
    //                             console.error("Error parsing email:", error);
    //                             rejectMessage(error);
    //                         }
    //                     });
    //                 });

    //                 msg.on("attributes", (attrs) => {
    //                     email.attrs = attrs;
    //                 });

    //                 msg.once("end", () => {
    //                     emails.push(email);
    //                 });
    //             });

    //             fetchPromises.push(parserPromise);
    //         });

    //         fetch.once("error", (err) => {
    //             console.error("Error fetching emails:", err);
    //             reject(err);
    //         });

    //         fetch.once("end", () => {
    //             Promise.all(fetchPromises)
    //                 .then(() => resolve(emails))
    //                 .catch(reject);
    //         });
    //     });
    // });
}





// para el automate
const gmailFilter = async ({
    email,
    password,
    query,
    userId,
    logs,
    // ftpData
    tokenGPT
}) => {
    try {
        ///
        //
        ///
        const imapConfig = getImapConfig(email, password);
        const imap = await connectToImap(imapConfig);
        await openInbox(imap);

        const emails = await searchEmails(imap, query, userId);

        const filteredEmails = [];
        const processedAttachments = [];

        for (const email of emails) {
            if (email.attachments && email.attachments.length > 0) {
                filteredEmails.push(email);

                for (const attachment of email.attachments) {
                    let processedData = await getGPTData({
                        attach: attachment,
                        token: tokenGPT
                    });
                    let newProcessedData = await calculateTaxesAndDiscounts(processedData.productList);

                    processedData.partialAmount = convertToNumber(processedData.partialAmount);
                    processedData.productList = newProcessedData;

                    processedData.taxesFromPartialAmount = processedData.partialAmount * 0.21;

                    processedData = replaceNotFoundWithEmptyString(processedData);
                    processedData.clientCif = extractCIF(processedData.clientCif);
                    processedData.clientNif = extractNIF(processedData.clientNif);

                    console.log("EMAIL", email);
                    processedAttachments.push({
                        email: {
                            subject: email.subject,
                            fromEmail: email.fromEmail,
                            toEmail: email.toEmail,
                            date: email.attrs.date,
                            subject: attachment.subject,
                        },
                        attachment: {
                            filename: attachment.filename,
                            mimeType: attachment.mimeType,
                            size: attachment.size,
                            emailId: attachment.emailId,
                        },
                        processedData,
                        xmlContent: obj,
                    });
                }
            }
        }

        imap.end();

        ///
        //
        ///

        let dataByEmails = processEmailsDetailedData(processedAttachments);
        console.log('66666666666666666666666666666666666666666')
        console.log("dataByEmails:", dataByEmails);
        // updateClientService({
        //   clientId: userId,
        //   toUpdate: { detailedTokenConsumption: dataByEmails },
        // });



        let totalTokensConsumed = 0
        let totalTokensPrice = 0

        processedAttachments.forEach((attach) => {
            totalTokensConsumed += attach?.processedData?.totalTokens || 0
            totalTokensPrice += attach?.processedData?.totalPrice || 0
        });



        console.log('update account!!!')

        // processedAttachments.forEach((attach) => {
        //   updateClientService({
        //     clientId: userId,
        //     toUpdate: {
        //       tokensConsumed: attach?.processedData?.totalTokens || 0,
        //       totalTokensPrice: attach?.processedData?.totalPrice || 0,
        //     },
        //   });
        // });


        // AUTOMATES

        // const filteredEmailsProcessed = await processDataAndAppend(
        //   "1Qq_YHkphBhmLzZt4Nyyi4FvIOeEYq75zujj2DIMDg9I",
        //   processedAttachments
        // );

        return {
            filteredEmails,
            processedAttachments,
        };
    } catch (err) {
        console.error("Error fetching emails:", err);
        return {
            message: "Failed to fetch emails",
            error: err.message
        };
    }
}




const addConnectionByGmail = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Configuración IMAP
        const imapConfig = {
            user: email,
            password: password,
            host: 'imap.gmail.com',
            port: 993,
            tls: true,
            tlsOptions: { rejectUnauthorized: false }
        };

        // Crear una promesa para manejar la conexión IMAP
        const imapConnectionPromise = new Promise((resolve, reject) => {
            const imap = new Imap(imapConfig);

            imap.once('ready', () => {
                console.log('Conexión IMAP a Gmail establecida con éxito');
                imap.end();
                resolve(true);
            });

            imap.once('error', (err) => {
                console.error('Error en la conexión IMAP:', err);
                reject(err);
            });

            imap.once('end', () => {
                console.log('Conexión IMAP terminada');
            });

            console.log('Intentando conectar a Gmail mediante IMAP...');
            imap.connect();
        });

        // Crear una promesa para verificar Nodemailer
        const nodemailerPromise = new Promise((resolve, reject) => {
            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: {
                    user: email,
                    pass: password
                }
            });

            transporter.verify((error, success) => {
                if (error) {
                    console.error('Error en la verificación de Nodemailer:', error);
                    reject(error);
                } else {
                    console.log('Servidor Nodemailer está listo para enviar mensajes');
                    resolve(true);
                }
            });
        });

        // Esperar a que ambas conexiones se verifiquen
        await Promise.all([imapConnectionPromise, nodemailerPromise]);

        // Si llegamos aquí, ambas conexiones tuvieron éxito
        return res.status(200).json({
            success: true,
            message: 'Conexión a Gmail establecida con éxito',
            data: { email }
        });

    } catch (error) {
        console.error('Error al conectar con Gmail:', error);
        return res.status(400).json({
            success: false,
            message: 'Error al establecer conexión con Gmail',
            error: error.message
        });
    }
};





module.exports = {
    searchGmail,

    gmailFilter,
    connectToImap,
    openInbox,
    getImapConfig,
    searchEmails,
    addConnectionByGmail
}