const express = require('express')
const router = express.Router()
const nextVideos = require('../data/videos.json')

router.get('/', function(req,res){
res.send(nextVideos);
})
router.post('/', function(req,res){
nextVideos.push(req.body);
return res.status(201).send(videos);
})


module.exports = router