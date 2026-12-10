// checks request body before task is created/updated
function validateTask(req, res, next){
    //request must be json
    if(!req.body){
        return res.status(400).json({error: 'Request body is required'});
    }

    const title = req.body.title;
    const description = req.body.description;
    const priority = req.body.priority;

    //title must be empty string
    if(typeof title != 'string' || title.trim() === ''){
       return res.status(400).json({error: 'Title is required and must be a non-empty string'}); 
    }

    //description is optional, must be string
    if(description !== undefined && typeof description !== 'string'){
        return res.status(400).json({error: 'Description must be a string'}); 
    }

    //priority is optional: low | medium | high
    if(priority !== undefined  && !['low', 'medium', 'high'].includes(priority)){
        return res.status(400).json({error: 'Priority must be low, medium or high'});
    }

    //continue to route
    next();
}
module.exports = validateTask;