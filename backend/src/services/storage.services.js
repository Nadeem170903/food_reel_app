const imageKite = require('imagekit');

const imagekit = new imageKite({
    publicKey: process.env.PUBLIC_KEY,
    privateKey: process.env.PRIVATE_KEY,
    urlEndpoint: process.env.END_POINT_URL
});

async function uploadFile(filePath , fileName){
    const result = await imagekit.upload({
        file:filePath,
        fileName:fileName,
    });

    return result;
}


module.exports = {
    uploadFile,
}

