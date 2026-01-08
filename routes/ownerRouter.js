const express = require('express');
const router = express.Router();
const ownerModel = require('../models/ownerModel');


if(process.env.NODE_ENV == 'development'){

    console.log("Development mode enabled, NODE_ENV:", process.env.NODE_ENV);

    router.post('/create', async  (req, res) => {
        // let owners = await ownerModel.find()

        // if(owners.length > 0) {
        //  return res
        // .status(503)
        // .send('You dont have permission to create more owners');
        // }
// unused variables / values
  try {
    console.log("req.body:", req.body);
            
    const {username, password, email, fullname} = req.body;
            
            let createdOwner = await ownerModel.create({
                username,  
                password,                                  
                email,
                fullname,
            })
            console.log("createdOwner:", createdOwner);
            res.status(201).json(createdOwner);
        }
        
        catch(err) {
            console.log("Error creating owner:", err);
            res.status(500).json({error: err.message});
        }
    })

}

router.get('/', (req, res) => {
    res.send('Owner Router Working');
});

module.exports = router;