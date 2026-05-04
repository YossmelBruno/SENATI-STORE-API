const express = require('express');
const router = express.Router();

//rUTA TEMPORAL (MIENTRAS DESAROLLAMOS)
router.get('/', (req, res) => {
    res.json({message: 'Ruta de usuarios -En desarrollo' });
    });

    //REGISTRO TEMPORAL
    router.post('/register', (req, res) => {
        res.json ({ message: 'Registro de usuarios - En desarrollo'});
    });
    
module.exports = router;