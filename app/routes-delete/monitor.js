const express = require('express');
const router = express.Router();
const { getStatsPolling } = require('../services/automate/core');

// Get monitoring stats
router.get('/stats', async (req, res) => {
    try {
        const stats = await getStatsPolling(req, res);
        return stats;
    } catch (error) {
        console.error('Error getting monitoring stats:', error);
        return res.status(500).json({
            success: false,
            message: 'Error retrieving monitoring stats',
            error: error.message
        });
    }
});

module.exports = router; 