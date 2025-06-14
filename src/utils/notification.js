import apiBackend from "@src/apiBackend.js";


export const updateNotificationDB = async (notificationId) => {
    try {
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;
        console.log('Updating notification in the database:', notificationId);
        // const response = await fetch(`${apiUrl}/api/notifications/view-notification`, {
        //     method: 'PUT',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({ notificationId }),
        // });
        const response = await apiBackend.put('/notifications/view-notification', { notificationId }, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        if (!response?.data?.success) {
            throw new Error('Failed to update notification');
        }

        return {
            success: true,
            error: false,
            message: 'Notification updated successfully',
            data: {
                id: notificationId,
                status: 'viewed'
            }
        }
    }catch (e) {
        return {
            success: false,
            error: true,
            message: e.message || 'Error updating notification in the database'
        };
    }
}

export default null;
