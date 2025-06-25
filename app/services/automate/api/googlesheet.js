const { google } = require("googleapis");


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
  


const client = new google.auth.JWT(keys.client_email, null, keys.private_key, [
    "https://www.googleapis.com/auth/spreadsheets",
  ]);
  

const prepareValuesForGoogleSheet = (data, headers) => {
    // Crear un array con el mismo número de elementos que headers
    const values = new Array(headers.length).fill('');
    
    // Mapear los datos a las columnas correspondientes
    for (let i = 0; i < headers.length; i++) {
        const header = headers[i].toLowerCase().trim();
        // Buscar la clave correspondiente en los datos
        const matchingKey = Object.keys(data).find(key => 
            key.toLowerCase().trim() === header
        );
        if (matchingKey) {
            values[i] = data[matchingKey];
        }
    }
    
    return values;
};

const appendDataToGoogleSheet = async (spreadsheetId, sheetName, data) => {
    const sheetsInstance = google.sheets({ version: "v4", auth: client });

    try {
        // Leer los headers existentes
        const readResponse = await sheetsInstance.spreadsheets.values.get({
            spreadsheetId: spreadsheetId,
            range: `${sheetName}!A1:Z1`,
        });

        let headers = [];
        if (readResponse.data.values && readResponse.data.values.length > 0) {
            headers = readResponse.data.values[0];
        } else {
            // Si no hay headers, crear nuevos basados en las claves de los datos
            headers = Object.keys(data);
            await sheetsInstance.spreadsheets.values.update({
                spreadsheetId,
                range: `${sheetName}!A1`,
                valueInputOption: "RAW",
                resource: { values: [headers] },
            });
        }

        // Preparar los valores basados en los headers
        const values = prepareValuesForGoogleSheet(data, headers);

        // Añadir los nuevos datos
        const resource = { values: [values] };
        const request = {
            spreadsheetId,
            range: `${sheetName}!A1`,
            valueInputOption: "RAW",
            resource,
        };

        const response = await sheetsInstance.spreadsheets.values.append(request);
        return response.data;
    } catch (err) {
        console.error("Error en appendDataToGoogleSheet:", err);
        throw err;
    }
};

const filterGoogleSheet = async (spreadsheetId, sheetName, items) => {
    try {
        for (const item of items) {
            if (item?.processedData) {
                await appendDataToGoogleSheet(spreadsheetId, sheetName, item.processedData );
            }
        }
        return { success: true, message: 'Datos procesados correctamente' };
    } catch (error) {
        console.error('Error en filterGoogleSheet:', error);
        throw error;
    }
};

module.exports = {
    filterGoogleSheet,
    prepareValuesForGoogleSheet,
    appendDataToGoogleSheet
}