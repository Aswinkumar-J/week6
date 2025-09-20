const ex = require('express');
const {cc, gc, uc} = require("../controllers/customerController");
const r = ex.Router();

r.post('/customers', cc);
r.get('/customers', gc);
r.put('/customers/:id', uc);

module.exports = r;
