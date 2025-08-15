const exp=require('express')
const validation = require('../middleware/validation');
const {getroute,delroute,postroute,putroute,allgetroute}=require("../controller/controllers");
const router=exp.Router();
router.use(validation);
router.route('/').post(postroute).get(allgetroute);
router.route('/:id').put(putroute).delete(delroute).get(getroute)
module.exports=router;