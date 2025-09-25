const express = require('express');
const path = require('path');
const billRoutes = require('./routes/billRoutes');

const app = express();


app.use('/static', express.static(path.join(__dirname, 'public/static')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/', billRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
