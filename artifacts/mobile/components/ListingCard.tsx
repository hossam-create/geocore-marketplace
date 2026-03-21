import { Feather, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import Colors from "@/constants/colors";
import type { Listing } from "@/context/AppContext";
import { useAppContext } from "@/context/AppContext";
import { formatPrice, formatRelativeTime, getAuctionTimeLeft } from "@/utils/format";

interface ListingCardProps {
  listing: Listing;
  compact?: boolean;
}

function HeartButton({ listing }: { listing: Listing }) {
  const { favorites, toggleFavorite } = useAppContext();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const isFav = favorites.includes(listing.id);
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(1.3, { damping: 3 }, () => {
      scale.value = withSpring(1);
    });
    toggleFavorite(listing.id);
  };

  return (
    <Pressable onPress={handlePress} hitSlop={8} style={styles.heartBtn}>
      <Animated.View style={animStyle}>
        <Ionicons
          name={isFav ? "heart" : "heart-outline"}
          size={20}
          color={isFav ? "#EF4444" : colors.textTertiary}
        />
      </Animated.View>
    </Pressable>
  );
}

export default function ListingCard({ listing, compact = false }: ListingCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: "/listing/[id]", params: { id: listing.id } });
  };

  const isAuction = listing.isAuction;
  const timeLeft = isAuction && listing.auctionEndsAt
    ? getAuctionTimeLeft(listing.auctionEndsAt)
    : null;

  return (
    <Pressable onPress={handlePress}>
      {({ pressed }) => (
        <View
          style={[
            styles.card,
            compact ? styles.cardCompact : styles.cardFull,
            { backgroundColor: colors.card, borderColor: colors.border },
            pressed && styles.pressed,
          ]}
        >
          <View
            style={[
              styles.imagePlaceholder,
              compact ? styles.imageCompact : styles.imageFull,
              { backgroundColor: colors.backgroundTertiary },
            ]}
          >
            <Feather name="image" size={compact ? 24 : 32} color={colors.textTertiary} />
            {listing.isFeatured && (
              <View style={[styles.featuredBadge, { backgroundColor: colors.tint }]}>
                <Text style={styles.featuredText}>Featured</Text>
              </View>
            )}
            {isAuction && (
              <View style={styles.auctionBadge}>
                <Feather name="zap" size={10} color="#fff" />
                <Text style={styles.auctionBadgeText}>Auction</Text>
              </View>
            )}
            <HeartButton listing={listing} />
          </View>

          <View style={styles.info}>
            <Text
              style={[styles.title, { color: colors.text }]}
              numberOfLines={compact ? 1 : 2}
            >
              {listing.title}
            </Text>

            {isAuction ? (
              <View style={styles.auctionRow}>
                <View>
                  <Text style={[styles.bidLabel, { color: colors.textTertiary }]}>
                    {listing.auctionType === "dutch" ? "Current price" : listing.auctionType === "reverse" ? "Leading bid" : "Current bid"}
                  </Text>
                  <Text style={[styles.price, { color: colors.tint }]}>
                    {formatPrice(listing.currentBid ?? 0, listing.currency ?? "AED")}
                  </Text>
                </View>
                {timeLeft && (
                  <View style={[styles.timer, { backgroundColor: colors.backgroundTertiary }]}>
                    <Feather name="clock" size={11} color={colors.tint} />
                    <Text style={[styles.timerText, { color: colors.tint }]}>
                      {timeLeft}
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              <Text style={[styles.price, { color: colors.tint }]}>
                {formatPrice(listing.price, listing.currency ?? "AED")}
              </Text>
            )}

            <View style={styles.meta}>
              <Feather name="map-pin" size={11} color={colors.textTertiary} />
              <Text style={[styles.metaText, { color: colors.textTertiary }]}>
                {listing.location}
              </Text>
              <Text style={[styles.dot, { color: colors.textTertiary }]}>·</Text>
              <Text style={[styles.metaText, { color: colors.textTertiary }]}>
                {formatRelativeTime(listing.createdAt)}
              </Text>
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardFull: {
    marginBottom: 12,
  },
  cardCompact: {
    width: 180,
    marginRight: 12,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  imageFull: {
    height: 180,
  },
  imageCompact: {
    height: 130,
  },
  featuredBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  featuredText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
  auctionBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "#0A1628",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
  },
  auctionBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  heartBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.9)",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: 12,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 20,
  },
  price: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  bidLabel: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
  auctionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timerText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginTop: 2,
  },
  metaText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  dot: {
    fontSize: 11,
  },
});
