/**
 * Notification Service
 * Manages notifications with efficient top 10 tracking
 */

class NotificationService {
    constructor() {
        // Priority queue to maintain top 10 notifications
        this.notifications = [];
        this.maxNotifications = 10;
        this.notificationId = 0;
        this.initializeNotifications();
    }

    /**
     * Initialize with sample notifications for demo
     */
    initializeNotifications() {
        const sampleNotifications = [
            {
                id: ++this.notificationId,
                title: 'Placement Drive - TCS',
                description: 'TCS is conducting placement drive for all eligible students',
                category: 'placement',
                priority: 9,
                timestamp: Date.now() - 3600000,
                company: 'TCS',
                date: '2026-06-05',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Ranking Update - Merit List',
                description: 'Final semester ranking has been released',
                category: 'ranking',
                priority: 8,
                timestamp: Date.now() - 1800000,
                department: 'Academic',
                semester: '6th',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Status: Campus WiFi Maintenance',
                description: 'WiFi will be down for maintenance on 2026-06-01',
                category: 'status',
                priority: 7,
                timestamp: Date.now() - 900000,
                affectedArea: 'Entire Campus',
                duration: '2 hours',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Hiring: Microsoft Internship',
                description: 'Microsoft is hiring for summer internship positions',
                category: 'hirings',
                priority: 10,
                timestamp: Date.now() - 600000,
                company: 'Microsoft',
                positions: 15,
                salary: '₹30,000/month',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Placement Drive - Infosys',
                description: 'Infosys hiring for full-time roles',
                category: 'placement',
                priority: 8.5,
                timestamp: Date.now() - 300000,
                company: 'Infosys',
                ctc: '₹8-10 LPA',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Class Test Schedule',
                description: 'Mid-semester class tests scheduled for next week',
                category: 'status',
                priority: 6,
                timestamp: Date.now() - 7200000,
                subjects: ['DSA', 'DBMS', 'OS'],
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Hiring: Google Internship',
                description: 'Google is hiring exceptional interns for summer 2026',
                category: 'hirings',
                priority: 9.5,
                timestamp: Date.now() - 5400000,
                company: 'Google',
                positions: 5,
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Rank Update - Performance Analysis',
                description: 'Your performance rank updated based on recent assessments',
                category: 'ranking',
                priority: 6.5,
                timestamp: Date.now() - 4500000,
                currentRank: 45,
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Placement Drive - Amazon',
                description: 'Amazon SDE internship selection process starts',
                category: 'placement',
                priority: 9.8,
                timestamp: Date.now() - 2700000,
                company: 'Amazon',
                location: 'Bangalore',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Campus Fest Announcement',
                description: 'Annual campus fest registrations are open',
                category: 'status',
                priority: 5,
                timestamp: Date.now() - 10800000,
                eventDate: '2026-06-15',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Hiring: Adobe Internship',
                description: 'Adobe is recruiting interns for Product Development',
                category: 'hirings',
                priority: 8.8,
                timestamp: Date.now() - 8100000,
                company: 'Adobe',
                verified: true
            },
            {
                id: ++this.notificationId,
                title: 'Placement Statistics Released',
                description: 'Previous year placement statistics and insights',
                category: 'ranking',
                priority: 5.5,
                timestamp: Date.now() - 12600000,
                avgPackage: '₹7.5 LPA',
                verified: true
            }
        ];

        this.notifications = sampleNotifications.sort((a, b) => b.priority - a.priority);
    }

    /**
     * Add a new notification and maintain top 10
     * Time Complexity: O(n) where n is typically 10
     * Space Complexity: O(1) - maintains fixed size
     */
    addNotification(notification) {
        notification.id = ++this.notificationId;
        notification.timestamp = Date.now();
        notification.verified = true;

        // Insert notification in sorted position
        const index = this.notifications.findIndex(n => n.priority < notification.priority);

        if (index === -1) {
            this.notifications.push(notification);
        } else {
            this.notifications.splice(index, 0, notification);
        }

        // Keep only top 10
        if (this.notifications.length > this.maxNotifications) {
            this.notifications = this.notifications.slice(0, this.maxNotifications);
        }

        return notification;
    }

    /**
     * Get top 10 notifications
     */
    getTop10Notifications() {
        return this.notifications.slice(0, this.maxNotifications);
    }

    /**
     * Get top 10 notifications by category
     */
    getTop10ByCategory(category) {
        return this.notifications
            .filter(n => n.category === category)
            .slice(0, this.maxNotifications);
    }

    /**
     * Get all notifications
     */
    getAllNotifications() {
        return this.notifications;
    }

    /**
     * Update notification priority (for real-time updates)
     * Maintains heap invariant
     */
    updateNotificationPriority(notificationId, newPriority) {
        const index = this.notifications.findIndex(n => n.id === notificationId);
        if (index !== -1) {
            this.notifications[index].priority = newPriority;
            // Re-sort to maintain order
            this.notifications.sort((a, b) => b.priority - a.priority);
            // Keep top 10
            if (this.notifications.length > this.maxNotifications) {
                this.notifications = this.notifications.slice(0, this.maxNotifications);
            }
        }
    }

    /**
     * Delete a notification
     */
    deleteNotification(notificationId) {
        const index = this.notifications.findIndex(n => n.id === notificationId);
        if (index !== -1) {
            this.notifications.splice(index, 1);
        }
    }

    /**
     * Get statistics about notifications
     */
    getStatistics() {
        const categories = {};
        this.notifications.forEach(n => {
            categories[n.category] = (categories[n.category] || 0) + 1;
        });

        return {
            totalNotifications: this.notifications.length,
            categorization: categories,
            topPriority: this.notifications[0]?.priority || 0,
            averagePriority:
                this.notifications.reduce((sum, n) => sum + n.priority, 0) / this.notifications.length
        };
    }
}

// Export singleton instance
export const notificationService = new NotificationService();
