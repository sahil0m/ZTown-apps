import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const mockReviews = [
  {
    id: 1,
    user: 'John D.',
    rating: 5,
    date: '2 days ago',
    verified: true,
    review: 'Amazing quality! Fits perfectly and looks exactly like the picture. Fast delivery too.',
    images: [],
  },
  {
    id: 2,
    user: 'Sarah M.',
    rating: 4,
    date: '5 days ago',
    verified: true,
    review: 'Good product, fabric is nice. The size was a bit smaller than expected but overall satisfied.',
    images: [],
  },
  {
    id: 3,
    user: 'Mike T.',
    rating: 5,
    date: '1 week ago',
    verified: false,
    review: 'Perfect! Will definitely order again.',
    images: [],
  },
];

export const ProductReviews = ({ product }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [showAll, setShowAll] = useState(false);
  const reviewsToShow = showAll ? mockReviews : mockReviews.slice(0, 3);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Ionicons
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={14}
        color={index < rating ? colors.secondary : colors.border}
      />
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.ratingSummary}>
          <Text style={[styles.ratingNumber, { color: colors.text }]}>{product.rating}</Text>
          <View style={styles.starsContainer}>
            {renderStars(Math.floor(product.rating))}
          </View>
          <Text style={[styles.reviewCount, { color: colors.textSecondary }]}>
            ({product.reviews} reviews)
          </Text>
        </View>
        <TouchableOpacity onPress={() => setShowAll(!showAll)}>
          <Text style={[styles.viewAll, { color: colors.primary }]}>
            {showAll ? 'Show Less' : 'View All'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.reviewsList} showsVerticalScrollIndicator={false}>
        {reviewsToShow.map((review) => (
          <View key={review.id} style={[styles.reviewCard, { backgroundColor: colors.surface }]}>
            <View style={styles.reviewHeader}>
              <View style={styles.userInfo}>
                <View style={[styles.avatar, { backgroundColor: colors.primary + '20' }]}>
                  <Text style={[styles.avatarText, { color: colors.primary }]}>
                    {review.user.charAt(0)}
                  </Text>
                </View>
                <View style={styles.userDetails}>
                  <View style={styles.userNameRow}>
                    <Text style={[styles.userName, { color: colors.text }]}>{review.user}</Text>
                    {review.verified && (
                      <View style={[styles.verifiedBadge, { backgroundColor: colors.primary + '20' }]}>
                        <Ionicons name="checkmark-circle" size={14} color={colors.primary} />
                        <Text style={[styles.verifiedText, { color: colors.primary }]}>Verified</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.ratingRow}>
                    <View style={styles.starsContainer}>{renderStars(review.rating)}</View>
                    <Text style={[styles.reviewDate, { color: colors.textSecondary }]}>
                      {review.date}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <Text style={[styles.reviewText, { color: colors.text }]}>{review.review}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[styles.writeReviewButton, { borderColor: colors.border }]}
        onPress={() => {}}
      >
        <Ionicons name="create-outline" size={18} color={colors.primary} />
        <Text style={[styles.writeReviewText, { color: colors.primary }]}>Write a Review</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  ratingSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingNumber: {
    fontSize: 24,
    fontWeight: '800',
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewCount: {
    fontSize: 14,
    marginLeft: 4,
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '700',
  },
  reviewsList: {
    maxHeight: 400,
  },
  reviewCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  reviewHeader: {
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
  },
  userDetails: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reviewDate: {
    fontSize: 12,
  },
  reviewText: {
    fontSize: 14,
    lineHeight: 20,
  },
  writeReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 8,
    marginTop: 8,
  },
  writeReviewText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

