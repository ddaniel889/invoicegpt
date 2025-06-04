const monitorRoutes = require('./routes/monitor');

// Monitoring routes
app.use('/monitor', monitorRoutes);

// Serve monitoring view
app.get('/monitor', (req, res) => {
    res.render('monitor');
}); 