

const { google } = require("googleapis");

// const keys = require("../emailManagerRelated/service-account.json");

// const keys = {
//     "client_email": "aythen@aythen-b638a.iam.gserviceaccount.com",
//     "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDdia2Vb99PLE9d\nRjvEOLycQcH+gEu/yMueRTeWvH6NQLCSs46Ol/SqrMJTTd4+LohuuxfQqraMLP+G\nspGpyZCIWm43AL3TGO7wYjydicIUueqRljjelY9FUXwMp4hu439AtS14biP4EpO5\n43P11SXy8alfqaFCH8pGiFowwFhVwLGMnPbUHHNIlONU90dUj6oMzUP8PX6/j7rl\ni6FtlfcOPWBWhp3dtb3zzIVdfXMH/KEtwgkjzy8CwM+W8XzAbpvL1bKnvWe02gsE\nOBSQBml8mip6mUxhZVLMpV/ysyQFQWMdJYSlDuJnhHxFP5eCBEVu0Ecm0O6K01MP\nSkjCqunTAgMBAAECggEAN6HOyuOUjtPAPFqaQJzE1HJ47lm2a/tXErAsFPjRyNPx\nY22ew3UqVj/a7sNzp2bVEQV/pgFwpQPZyTAHfz0kQ/F9kudnQ98ThZ8NvLvu1niX\njKbOMisZlt0vCxh5HOuZNZ0pxX/XHYFAwqH5KUc05+zCzUiSO8Iy8AJmr65loGaz\nI9urOmUBvGEYFr2FMTTp4QwcIt88ql0hSl5L1Bp/YTCbepHTrrAkWIzs0kSLcrkU\nR1pYasy7pZkrQYxsPh1gNjdPt2iDIlKh/ON8ltiqh5KBP1HwhosUe6tSmyJmxsCE\njxmkL20byUmktiK4RgpYU+FD68ZHJfc9QM9HxW2YhQKBgQD1/lAFrN3iZwlsbfFl\nYjWRab5OWeZBnFUdnY6wpgTZ+MWevW84pThd83FusnXrFGsZV1dC0WvTSf7iAPuH\nlABZFP62b/rWpowrf5Zv+ISpO5++8F2Q4Nor2HBvm3twKNIgiY0KPcbJfqbmbr7w\nLB3fJ6oTqF4s6zE48j2/janoBQKBgQDmjLGNQ7TwakkbPPTB4kQlgHDClQsEhdgt\ntiAbmsk8smmRN/G9dRh5vgYusKuWrZXK76FSmLX/B+HLkiec+4/ow8YJ8xx9nUqY\nCqHacFW3UkhosjMWDJ/bElsXbIE5yAWGwtFx1tjL4b4MD51WwWZ3ujWwgLlY3Pgc\ndigRQ+pp9wKBgQCsTvEaqJXbyrTNIM3gaESBkQJeu5YQC0OLtRuIHSJ01E8I/ER1\n9zVeifHAynzSp8DFRWq4QR04KTLCeFG4DDGaNJyeih24UX0J0xs7X2b9a+hfxNql\navsnjzpi0xRJ4i4d4HvM2qzt4ythad2ROjXKZGw7zMn6yNv3uacLEF4dSQKBgQCy\nEuHhNva+65lkDIUQbHAudzKhWPWVnLwJMq9CIyBkXXnkzM1PhO5OulOUJKmkTJdy\nk/yLC6EnRzNERbOLMVNKekywyrKq458GKNAzJKlQW6HKHDoRQdcHIvpw8UIvGywJ\nltinkUcK02YzcqwYonE+8PkfR43h8WtCsJDqJQceqQKBgQCNRacUsCrwtJihjCsN\nGdBK6JgAKolNN5lbiIjH8ITtqLUm9h6+xebtQuBb0pur/CrkEk15iF2CVbEumb84\nDkRaOBHhNjQ7Vvo7yJ/DAX1YL6PXnjxHUFLxnOuJXrhM7/K+Vfihy7T5iracosVu\nPKtOxy+7/rDlxfhzub6o299Zlw==\n-----END PRIVATE KEY-----\n",
//     // "client_email": "email-manager@email-manager-444614.iam.gserviceaccount.com",
//     // "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDdia2Vb99PLE9d\nRjvEOLycQcH+gEu/yMueRTeWvH6NQLCSs46Ol/SqrMJTTd4+LohuuxfQqraMLP+G\nspGpyZCIWm43AL3TGO7wYjydicIUueqRljjelY9FUXwMp4hu439AtS14biP4EpO5\n43P11SXy8alfqaFCH8pGiFowwFhVwLGMnPbUHHNIlONU90dUj6oMzUP8PX6/j7rl\ni6FtlfcOPWBWhp3dtb3zzIVdfXMH/KEtwgkjzy8CwM+W8XzAbpvL1bKnvWe02gsE\nOBSQBml8mip6mUxhZVLMpV/ysyQFQWMdJYSlDuJnhHxFP5eCBEVu0Ecm0O6K01MP\nSkjCqunTAgMBAAECggEAN6HOyuOUjtPAPFqaQJzE1HJ47lm2a/tXErAsFPjRyNPx\nY22ew3UqVj/a7sNzp2bVEQV/pgFwpQPZyTAHfz0kQ/F9kudnQ98ThZ8NvLvu1niX\njKbOMisZlt0vCxh5HOuZNZ0pxX/XHYFAwqH5KUc05+zCzUiSO8Iy8AJmr65loGaz\nI9urOmUBvGEYFr2FMTTp4QwcIt88ql0hSl5L1Bp/YTCbepHTrrAkWIzs0kSLcrkU\nR1pYasy7pZkrQYxsPh1gNjdPt2iDIlKh/ON8ltiqh5KBP1HwhosUe6tSmyJmxsCE\njxmkL20byUmktiK4RgpYU+FD68ZHJfc9QM9HxW2YhQKBgQD1/lAFrN3iZwlsbfFl\nYjWRab5OWeZBnFUdnY6wpgTZ+MWevW84pThd83FusnXrFGsZV1dC0WvTSf7iAPuH\nlABZFP62b/rWpowrf5Zv+ISpO5++8F2Q4Nor2HBvm3twKNIgiY0KPcbJfqbmbr7w\nLB3fJ6oTqF4s6zE48j2/janoBQKBgQDmjLGNQ7TwakkbPPTB4kQlgHDClQsEhdgt\ntiAbmsk8smmRN/G9dRh5vgYusKuWrZXK76FSmLX/B+HLkiec+4/ow8YJ8xx9nUqY\nCqHacFW3UkhosjMWDJ/bElsXbIE5yAWGwtFx1tjL4b4MD51WwWZ3ujWwgLlY3Pgc\ndigRQ+pp9wKBgQCsTvEaqJXbyrTNIM3gaESBkQJeu5YQC0OLtRuIHSJ01E8I/ER1\n9zVeifHAynzSp8DFRWq4QR04KTLCeFG4DDGaNJyeih24UX0J0xs7X2b9a+hfxNql\navsnjzpi0xRJ4i4d4HvM2qzt4ythad2ROjXKZGw7zMn6yNv3uacLEF4dSQKBgQCy\nEuHhNva+65lkDIUQbHAudzKhWPWVnLwJMq9CIyBkXXnkzM1PhO5OulOUJKmkTJdy\nk/yLC6EnRzNERbOLMVNKekywyrKq458GKNAzJKlQW6HKHDoRQdcHIvpw8UIvGywJ\nltinkUcK02YzcqwYonE+8PkfR43h8WtCsJDqJQceqQKBgQCNRacUsCrwtJihjCsN\nGdBK6JgAKolNN5lbiIjH8ITtqLUm9h6+xebtQuBb0pur/CrkEk15iF2CVbEumb84\nDkRaOBHhNjQ7Vvo7yJ/DAX1YL6PXnjxHUFLxnOuJXrhM7/K+Vfihy7T5iracosVu\nPKtOxy+7/rDlxfhzub6o299Zlw==\n-----END PRIVATE KEY-----\n",
// }

const keys = {
    "type": "service_account",
    "project_id": "aythen-b638a",
    "private_key_id": "363e23ae1ad0e0be66ac6bf10405548905f9b08d",
    "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCYJ4JiqvrQo19E\nNv6obQInAd3tHe7Iruq+OK/ZKrObo1lXh5ZVJcigICi5tBWDCOI6ah/S+sh93GUS\nOKYesJ6lW2eoZMsdAmBly+TSlSrtqL6UM4Pj/vWhFYbTM+LARFVT4zxrr8kV/Pqp\nvfpi8FQLcIlTtVx/RcfJqExrpHbfxX8P5KfWFbzpz2iPzJ4wAy1/eKXPSzRJlOwV\nd1rWRhXz4ebAR9iS474N2q9gNpeU9cNcMo+jF5zeJm0G/Pbpmm1isI6swbRllS8Z\nmehGs9Ygis84JcaVfTeggBNC8ShC5A82JgWtclBwD/qkwMewFRQ9k7rJdOh7CUwV\n3Cpy3JuZAgMBAAECggEADucm+k+uVs6U4rATFZK6K4rsK0qLj5F+Z/8fNJsROFUL\nR6tkOj1qRX2dr47BeqVDz1GDG3c5bKAWydTNnjAerqouYLKHdUIJ1Ut5Kd0ddTJa\nTfBiLzjTFm67o9n8EDWOBZqHJpimdMzKDbBdCXrQdV+Vu9XsOoHhtZ4STVeXCYf+\nY5UTqBOT+lElzaWmMD0pKVgPKIspALSsXWC8LnM8BC5c9k+qq5eo1lAyxFa4Jvty\ngvM4nOo1FzMNc5XYhrvC038qyn7s+4Y4ueqBQtmTKvjx09qQ76WgOpfDDNDJhWEh\nWW982OyNKs3Eulbe2lqQ2yDAZ3CSK/zICuUVwAKyFwKBgQC6kxLZBVoYP2hy3HMN\nktrFtoq5v1vTUT9lzHDnPL307SCNAlymTsMPvPIZhkSV/vVyFzURrW+TlGcYyC06\nCU3yD1rQbAEOl04izIs9iwUiwaGWh4gQm7gtX+GSvIBtSmAf3GT61t7MnsjjTN3T\n4TOPP3oOsWixb0CRF4hM+UUpKwKBgQDQxZmHv9N4TmRKec2yZ9Cnv/KGN9PIhbqj\n1L6GGuevZ6SYOnlPGQPfq3sWw+AxFIQERHRZzVPzdPsKdMAn5MQUFE+wkj2ckkKu\n3MNfXzFo7VFJcKKf5J5K6y63ywnDoVhwituo2qj7spBeAxh8I+oW69vBeHHtUNPy\noN2MZq6kSwKBgDvqOyVCWLpssmggbzourN7NTiN0VlK4Rrm0O5WmpgHfnJJr7cDi\njjWhocWcnq3koIGw/jPdFHW6NJl6vzth/Yv8bld8N6Kt6EO4mAZ9fHq6399tSr66\noxy/K7tpmXx/Y/sXVb5P/mCLpUuJRbtjGKGp6tKJGmvQpFVzzyuY6SLdAoGAEiKo\nJJewSgodQi70hGPqRzgwXCJrXkbnoKWxazrZF26caLDjqtBUetCNn7uiNQFAOpKr\nvMVOXp6x1AWyT4Ta15ewGHmLqpc1/bSlsBo305KR9hw3tEYKzh1B8KtNjNXuNdCK\nJk/gUAUB73i7XsVL53PToinRU7kqwC/jLvgYgaMCgYEAugKGukz6DLD5ek7JQa7v\nixOuJoeRIJsL4DEADWEEkD3zMO36etc7f8erGHeaJwyey0z3FqrmFcG4/Sl6sZ7A\nbT5sIRTXaB4Rc0xmW8o3rUYyO/a/uILEAsnDrLxjCwJlOtO4ZwMTqi57XEgBFzuV\nytbRgKS824jSBjMGRApDxl8=\n-----END PRIVATE KEY-----\n",
    "client_email": "aythen@aythen-b638a.iam.gserviceaccount.com",
    "client_id": "101578286342170706254",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/aythen%40aythen-b638a.iam.gserviceaccount.com",
    "universe_domain": "googleapis.com"
  }
  

// const { updateClientService } = require("./emailManager");
// const tempDir = "./temp";
// const sheets = google.sheets("v4");
// const { mul } = require("@tensorflow/tfjs");

// const Imap = require("imap");

// const nano = require("nano")("http://admin:1234@127.0.0.1:5984");



const client = new google.auth.JWT(keys.client_email, null, keys.private_key, [
    "https://www.googleapis.com/auth/spreadsheets",
  ]);
  
//   https://docs.google.com/spreadsheets/d/1_3aJpwNArZx_ArhsBaU8YCnd-iNdunIE26_kahlGyCE/edit?usp=sharing

const prepareValuesForGoogleSheet = (data) => {
    const { productList, ...rest } = data;
    const productListLength = productList?.length;

    return [
        rest.documentType,
        rest.invoiceDate,
        `${rest.expirationDateYear}-${rest.expirationDateMonth}-${rest.expirationDateDay}`,
        rest.numberDocument,
        rest.clientCif,
        rest.clientNif,
        rest.clientName,
        rest.clientAddress,
        rest.clientCity,
        rest.clientZip,
        rest.conditionPay,
        rest.partialAmount,
        rest.discountAmount,
        rest.totalAmount,
        productListLength,
        rest.attachFileName,
    ];
};

const appendDataToGoogleSheet = async (spreadsheetId, data) => {
    const headers = [
        "Document Type",
        "Invoice Date",
        "Expiration Date",
        "Document Number",
        "Client CIF",
        "Client NIF",
        "Client Name",
        "Client Address",
        "Client City",
        "Client Zip",
        "Payment Condition",
        "Partial Amount",
        "Discount Amount",
        "Total Amount",
        "Product Count",
        "Attachment File Name",
    ];
    const sheetsInstance = google.sheets({ version: "v4", auth: client });

    try {
        const readResponse = await sheetsInstance.spreadsheets.values.get({
            spreadsheetId: spreadsheetId,
            range: "Hoja 1!A1:Z1",
        });

        if (!readResponse.data.values || readResponse.data.values.length === 0) {
            await sheetsInstance.spreadsheets.values.append({
                spreadsheetId,
                range: "Hoja 1!A1",
                valueInputOption: "RAW",
                resource: { values: [headers] },
            });
        }
    } catch (err) {
        console.error(
            "Read operation failed, assuming need for headers:",
            err.message
        );

        await sheetsInstance.spreadsheets.values.update({
            spreadsheetId,
            range: "Hoja 1!A1",
            valueInputOption: "RAW",
            resource: { values: [headers] },
        });
    }

    const resource = { values: [data] };
    const request = {
        spreadsheetId,
        range: "Hoja 1",
        valueInputOption: "RAW",
        resource,
    };

    try {
        const response = await sheetsInstance.spreadsheets.values.append(request);
        // console.log("Data appended:", response.data);
    } catch (err) {
        console.error("API returned an error during append:", err);
    }
};


const filterGoogleSheet = async (spreadsheetId, items) => {
    for (const item of items) {
      if (item?.processedData) {
        console.log('111')
        const data = prepareValuesForGoogleSheet(item?.processedData);
        console.log('filter google sheet data =>', data)
        await appendDataToGoogleSheet(spreadsheetId, data);
      }
    }
  };



module.exports = {
    filterGoogleSheet,
    prepareValuesForGoogleSheet,
    appendDataToGoogleSheet
}