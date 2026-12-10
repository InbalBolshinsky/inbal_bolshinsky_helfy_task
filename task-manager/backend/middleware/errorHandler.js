// handle any errors that happen in the app

function errorHandler(err, req, res, next){
    console.log('err');

    // if the client sent a json that can't be parsed
    if(err.type === 'entity.parse.failed'){
        return res.status(400).json({error: 'Invalid JSON in request body'});
    }

    //any other error is a server problem:
    res.status(500).json({error: 'Something went wrong on the server'});
}

module.exports = errorHandler;