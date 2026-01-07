import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { useNotificationStore } from '../../store/useNotificationStore';
import { lightColors, darkColors } from '../../theme';
import { useFirstMount } from '../../hooks/useFirstMount';

const getNotificationIcon = (type) => {
  switch (type) {
    case 'order':
      return 'bag-check';
    case 'offer':
      return 'gift';
    case 'payment':
      return 'card';
    case 'delivery':
      return 'bicycle';
    default:
      return 'notifications';
  }
};

const getNotificationColor = (type, colors) => {
  switch (type) {
    case 'order':
      return colors.primary;
    case 'offer':
      return '#FFC300';
    case 'payment':
      return '#4CAF50';
    case 'delivery':
      return '#2196F3';
    default:
      return colors.textSecondary;
  }
};

export const NotificationsScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { notifications, unreadCount, initNotifications, markAsRead, markAllAsRead, deleteNotification } = useNotificationStore();
  const colors = isDark ? darkColors : lightColors;
  const isFirstMount = useFirstMount();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    initNotifications();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    initNotifications();
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleNotificationPress = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    
    // Navigate based on notification type
    if (notification.type === 'order' && notification.data?.orderId) {
      navigation.navigate('OrderDetail', { orderId: notification.data.orderId });
    } else if (notification.type === 'offer' && notification.data?.shopId) {
      navigation.navigate('ShopDetail', { shopId: notification.data.shopId });
    }
  };

  const groupedNotifications = notifications.reduce((acc, notif) => {
    const date = new Date(notif.time);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    let group;
    if (notif.time.includes('hour') || notif.time.includes('minute')) {
      group = 'Today';
    } else if (notif.time.includes('day ago')) {
      const days = parseInt(notif.time);
      group = days === 1 ? 'Yesterday' : `${days} days ago`;
    } else {
      group = 'Earlier';
    }
    
    if (!acc[group]) acc[group] = [];
    acc[group].push(notif);
    return acc;
  }, {});

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
            <Text style={[styles.markAllText, { color: colors.primary }]}>Mark all read</Text>
          </TouchableOpacity>
        )}
        {unreadCount === 0 && <View style={styles.placeholder} />}
      </View>

      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="notifications-outline" size={80} color={colors.textSecondary} />
          <Text style={[styles.emptyText, { color: colors.text }]}>No notifications</Text>
          <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
            You're all caught up!
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
        >
          {Object.entries(groupedNotifications).map(([group, groupNotifications], groupIndex) => (
            <View key={group} style={styles.group}>
              <Text style={[styles.groupTitle, { color: colors.textSecondary }]}>{group}</Text>
              {groupNotifications.map((notification, index) => {
                const iconColor = getNotificationColor(notification.type, colors);
                return (
                  <Animated.View
                    key={notification.id}
                    entering={isFirstMount ? FadeInRight.delay(groupIndex * 20 + index * 15).duration(200) : undefined}
                  >
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleNotificationPress(notification)}
                      style={[
                        styles.notificationCard,
                        {
                          backgroundColor: notification.read ? colors.card : colors.primary + '08',
                          borderLeftColor: iconColor,
                        },
                      ]}
                    >
                      <View style={[styles.iconContainer, { backgroundColor: iconColor + '20' }]}>
                        <Ionicons name={getNotificationIcon(notification.type)} size={22} color={iconColor} />
                      </View>
                      <View style={styles.notificationContent}>
                        <View style={styles.notificationHeader}>
                          <Text style={[styles.notificationTitle, { color: colors.text }]}>
                            {notification.title}
                          </Text>
                          {!notification.read && (
                            <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
                          )}
                        </View>
                        <Text style={[styles.notificationMessage, { color: colors.textSecondary }]} numberOfLines={2}>
                          {notification.message}
                        </Text>
                        <Text style={[styles.notificationTime, { color: colors.textSecondary }]}>
                          {notification.time}
                        </Text>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => deleteNotification(notification.id)}
                        style={styles.deleteButton}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <Ionicons name="close" size={18} color={colors.textSecondary} />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  </Animated.View>
                );
              })}
            </View>
          ))}
          <View style={{ height: 20 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '800',
  },
  markAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  markAllText: {
    fontSize: 14,
    fontWeight: '700',
  },
  placeholder: {
    width: 80,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  group: {
    padding: 16,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  notificationCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
});

