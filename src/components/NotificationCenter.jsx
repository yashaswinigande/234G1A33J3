import { useState, useEffect } from 'react';
import { notificationService } from '../services/notificationService';
import './NotificationCenter.css';

export default function NotificationCenter() {
    const [notifications, setNotifications] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadNotifications('all');
        setStats(notificationService.getStatistics());
    }, []);

    const loadNotifications = (category) => {
        setSelectedCategory(category);
        if (category === 'all') {
            setNotifications(notificationService.getTop10Notifications());
        } else {
            setNotifications(notificationService.getTop10ByCategory(category));
        }
    };

    const getCategoryColor = (category) => {
        const colors = {
            placement: '#FF6B6B',
            ranking: '#4ECDC4',
            status: '#45B7D1',
            hirings: '#96CEB4'
        };
        return colors[category] || '#999';
    };

    const getCategoryLabel = (category) => {
        const labels = {
            placement: '💼 Placement',
            ranking: '📊 Ranking',
            status: '📢 Status',
            hirings: '🎯 Hirings'
        };
        return labels[category] || category;
    };

    return (
        <div className="notification-center">
            <header className="notification-header">
                <h1>🎓 Campus Notifications Hub</h1>
                <p>Stay updated with the top 10 priority notifications</p>
            </header>

            {/* Statistics Section */}
            {stats && (
                <div className="stats-section">
                    <div className="stat-card">
                        <div className="stat-value">{stats.totalNotifications}</div>
                        <div className="stat-label">Total Notifications</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">{stats.topPriority.toFixed(1)}</div>
                        <div className="stat-label">Max Priority</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">{stats.averagePriority.toFixed(1)}</div>
                        <div className="stat-label">Avg Priority</div>
                    </div>
                </div>
            )}

            {/* Category Filter Buttons */}
            <div className="filter-buttons">
                <button
                    className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => loadNotifications('all')}
                >
                    📌 All Notifications
                </button>
                <button
                    className={`filter-btn ${selectedCategory === 'placement' ? 'active' : ''}`}
                    style={{
                        borderColor: getCategoryColor('placement'),
                        color: selectedCategory === 'placement' ? '#fff' : getCategoryColor('placement'),
                        backgroundColor: selectedCategory === 'placement' ? getCategoryColor('placement') : 'transparent'
                    }}
                    onClick={() => loadNotifications('placement')}
                >
                    💼 Placements
                </button>
                <button
                    className={`filter-btn ${selectedCategory === 'ranking' ? 'active' : ''}`}
                    style={{
                        borderColor: getCategoryColor('ranking'),
                        color: selectedCategory === 'ranking' ? '#fff' : getCategoryColor('ranking'),
                        backgroundColor: selectedCategory === 'ranking' ? getCategoryColor('ranking') : 'transparent'
                    }}
                    onClick={() => loadNotifications('ranking')}
                >
                    📊 Rankings
                </button>
                <button
                    className={`filter-btn ${selectedCategory === 'status' ? 'active' : ''}`}
                    style={{
                        borderColor: getCategoryColor('status'),
                        color: selectedCategory === 'status' ? '#fff' : getCategoryColor('status'),
                        backgroundColor: selectedCategory === 'status' ? getCategoryColor('status') : 'transparent'
                    }}
                    onClick={() => loadNotifications('status')}
                >
                    📢 Status
                </button>
                <button
                    className={`filter-btn ${selectedCategory === 'hirings' ? 'active' : ''}`}
                    style={{
                        borderColor: getCategoryColor('hirings'),
                        color: selectedCategory === 'hirings' ? '#fff' : getCategoryColor('hirings'),
                        backgroundColor: selectedCategory === 'hirings' ? getCategoryColor('hirings') : 'transparent'
                    }}
                    onClick={() => loadNotifications('hirings')}
                >
                    🎯 Hirings
                </button>
            </div>

            {/* Notifications List */}
            <div className="notifications-container">
                {notifications.length > 0 ? (
                    <div className="notifications-grid">
                        {notifications.map((notification, index) => (
                            <div
                                key={notification.id}
                                className="notification-card"
                                style={{
                                    borderLeftColor: getCategoryColor(notification.category),
                                    animationDelay: `${index * 0.05}s`
                                }}
                            >
                                <div className="notification-header-card">
                                    <div className="notification-rank">#{index + 1}</div>
                                    <div className="notification-title">{notification.title}</div>
                                    <div className="priority-badge" style={{ backgroundColor: getCategoryColor(notification.category) }}>
                                        Priority: {notification.priority.toFixed(1)}/10
                                    </div>
                                </div>

                                <p className="notification-description">{notification.description}</p>

                                <div className="notification-meta">
                                    <span className="category-tag" style={{ backgroundColor: getCategoryColor(notification.category) }}>
                                        {getCategoryLabel(notification.category)}
                                    </span>
                                    {notification.company && (
                                        <span className="meta-tag">🏢 {notification.company}</span>
                                    )}
                                    {notification.ctc && (
                                        <span className="meta-tag">💰 {notification.ctc}</span>
                                    )}
                                    {notification.positions && (
                                        <span className="meta-tag">👥 {notification.positions} positions</span>
                                    )}
                                    {notification.date && (
                                        <span className="meta-tag">📅 {notification.date}</span>
                                    )}
                                    {notification.semester && (
                                        <span className="meta-tag">📚 Sem {notification.semester}</span>
                                    )}
                                    {notification.currentRank && (
                                        <span className="meta-tag">🏆 Rank #{notification.currentRank}</span>
                                    )}
                                </div>

                                <div className="notification-footer">
                                    <span className="timestamp">
                                        {new Date(notification.timestamp).toLocaleString()}
                                    </span>
                                    {notification.verified && (
                                        <span className="verified-badge">✓ Verified</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>No notifications available</p>
                    </div>
                )}
            </div>

            {/* Information Section */}
            <div className="info-section">
                <h3>ℹ️ How the Top 10 System Works</h3>
                <ul>
                    <li><strong>Priority Scoring:</strong> Each notification has a priority score (0-10)</li>
                    <li><strong>Efficient Maintenance:</strong> As new notifications arrive, they are inserted in sorted order (O(n) where n ≤ 10)</li>
                    <li><strong>Automatic Pruning:</strong> Only top 10 are retained; lower priority ones are removed</li>
                    <li><strong>Category Filtering:</strong> View top notifications per category</li>
                    <li><strong>Real-time Updates:</strong> Priority updates trigger re-sorting to maintain heap invariant</li>
                </ul>
            </div>
        </div>
    );
}
