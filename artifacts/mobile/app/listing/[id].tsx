import { Feather, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { useAppContext } from "@/context/AppContext";
import {
  formatAuctionType,
  formatPrice,
  formatRelativeTime,
  getAuctionTimeLeft,
  getConditionColor,
  getConditionLabel,
} from "@/utils/format";

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const { listings, favorites, toggleFavorite, startConversation, user } =
    useAppContext();

  const listing = listings.find((l) => l.id === id);
  const isFav = favorites.includes(id ?? "");
  const [bidAmount, setBidAmount] = useState("");

  if (!listing) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>
          Listing not found
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.backLink, { color: colors.tint }]}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const timeLeft =
    listing.isAuction && listing.auctionEndsAt
      ? getAuctionTimeLeft(listing.auctionEndsAt)
      : null;

  const handleContact = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const convId = startConversation(listing);
    router.push({ pathname: "/conversation/[id]", params: { id: convId } });
  };

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleFavorite(listing.id);
  };

  const handleBid = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Bid Placed",
      `Your bid of ${formatPrice(listing.currentBid! + 100)} has been placed successfully.`,
      [{ text: "Great!" }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.imageContainer}>
        <View style={[styles.imagePlaceholder, { backgroundColor: colors.backgroundTertiary }]}>
          <Feather name="image" size={48} color={colors.textTertiary} />
        </View>

        <View
          style={[
            styles.topBar,
            { paddingTop: isWeb ? 67 : insets.top + 8 },
          ]}
        >
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.circleBtn,
              { backgroundColor: "rgba(0,0,0,0.4)", opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Feather name="arrow-left" size={20} color="#fff" />
          </Pressable>
          <View style={styles.topBarRight}>
            <Pressable
              onPress={handleFavorite}
              style={({ pressed }) => [
                styles.circleBtn,
                { backgroundColor: "rgba(0,0,0,0.4)", opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Ionicons
                name={isFav ? "heart" : "heart-outline"}
                size={20}
                color={isFav ? "#EF4444" : "#fff"}
              />
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.circleBtn,
                { backgroundColor: "rgba(0,0,0,0.4)", opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Feather name="share-2" size={18} color="#fff" />
            </Pressable>
          </View>
        </View>

        {listing.isAuction && timeLeft && (
          <View style={styles.auctionOverlay}>
            <Feather name="zap" size={12} color="#fff" />
            <Text style={styles.auctionOverlayText}>
              {formatAuctionType(listing.auctionType)} Auction · Ends in {timeLeft}
            </Text>
          </View>
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text }]}>{listing.title}</Text>
          {listing.isAuction ? (
            <View style={styles.bidInfo}>
              <Text style={[styles.bidLabel, { color: colors.textTertiary }]}>
                Current bid
              </Text>
              <Text style={[styles.price, { color: colors.tint }]}>
                {formatPrice(listing.currentBid ?? 0)}
              </Text>
              <Text style={[styles.bidCount, { color: colors.textTertiary }]}>
                {listing.bidCount} bids
              </Text>
            </View>
          ) : (
            <Text style={[styles.price, { color: colors.tint }]}>
              {formatPrice(listing.price)}
            </Text>
          )}
        </View>

        <View style={styles.badges}>
          <View
            style={[
              styles.badge,
              { backgroundColor: getConditionColor(listing.condition) + "20" },
            ]}
          >
            <View
              style={[
                styles.dot,
                { backgroundColor: getConditionColor(listing.condition) },
              ]}
            />
            <Text
              style={[
                styles.badgeText,
                { color: getConditionColor(listing.condition) },
              ]}
            >
              {getConditionLabel(listing.condition)}
            </Text>
          </View>

          {listing.isFeatured && (
            <View style={[styles.badge, { backgroundColor: colors.tint + "20" }]}>
              <Feather name="star" size={11} color={colors.tint} />
              <Text style={[styles.badgeText, { color: colors.tint }]}>Featured</Text>
            </View>
          )}
        </View>

        <View style={[styles.metaRow, { borderColor: colors.border }]}>
          <View style={styles.metaItem}>
            <Feather name="map-pin" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {listing.location}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Feather name="clock" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {formatRelativeTime(listing.createdAt)}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Feather name="eye" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {listing.views.toLocaleString()} views
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Description
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {listing.description}
          </Text>
        </View>

        {listing.tags.length > 0 && (
          <View style={styles.tags}>
            {listing.tags.map((tag) => (
              <View
                key={tag}
                style={[styles.tag, { backgroundColor: colors.backgroundTertiary }]}
              >
                <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View
          style={[
            styles.sellerCard,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <View style={[styles.sellerAvatar, { backgroundColor: colors.tint }]}>
            <Feather name="user" size={18} color="#fff" />
          </View>
          <View style={styles.sellerInfo}>
            <Text style={[styles.sellerName, { color: colors.text }]}>
              {listing.sellerName}
            </Text>
            <Text style={[styles.sellerSub, { color: colors.textTertiary }]}>
              Trusted seller
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.textTertiary} />
        </View>

        <View style={{ height: isWeb ? 120 : 140 }} />
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: isWeb ? 34 : insets.bottom + 12,
            backgroundColor: colors.backgroundSecondary,
            borderTopColor: colors.border,
          },
        ]}
      >
        {listing.isAuction ? (
          <View style={styles.bidRow}>
            <View
              style={[
                styles.bidInputContainer,
                { backgroundColor: colors.backgroundTertiary, flex: 1 },
              ]}
            >
              <Text style={[styles.bidPrefix, { color: colors.textTertiary }]}>
                AED
              </Text>
              <Text style={[styles.bidInputText, { color: colors.text }]}>
                {(listing.currentBid ?? 0) + 100}
              </Text>
            </View>
            <Pressable
              onPress={handleBid}
              style={({ pressed }) => [
                styles.bidBtn,
                { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Feather name="zap" size={16} color="#fff" />
              <Text style={styles.bidBtnText}>Place Bid</Text>
            </Pressable>
          </View>
        ) : listing.sellerId !== user.id ? (
          <View style={styles.actionRow}>
            <Pressable
              onPress={handleContact}
              style={({ pressed }) => [
                styles.contactBtn,
                { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Feather name="message-circle" size={18} color="#fff" />
              <Text style={styles.contactBtnText}>Message Seller</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.offerBtn,
                { borderColor: colors.tint, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <Text style={[styles.offerBtnText, { color: colors.tint }]}>
                Make Offer
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.ownerRow}>
            <Feather name="check-circle" size={18} color={colors.success} />
            <Text style={[styles.ownerText, { color: colors.textSecondary }]}>
              This is your listing
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
  },
  backLink: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  imageContainer: {
    height: 280,
    position: "relative",
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  topBarRight: {
    flexDirection: "row",
    gap: 8,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  auctionOverlay: {
    position: "absolute",
    bottom: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(10, 22, 40, 0.85)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  auctionOverlayText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  scroll: { flex: 1 },
  content: {
    padding: 16,
    gap: 16,
  },
  titleRow: {
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    lineHeight: 30,
  },
  price: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  bidInfo: {
    gap: 2,
  },
  bidLabel: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  bidCount: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  badges: {
    flexDirection: "row",
    gap: 8,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  description: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  sellerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  sellerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  sellerInfo: { flex: 1 },
  sellerName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  sellerSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  bottomBar: {
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
  },
  contactBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  contactBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  offerBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  offerBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  bidRow: {
    flexDirection: "row",
    gap: 10,
  },
  bidInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  bidPrefix: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  bidInputText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  bidBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  bidBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
  ownerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
  },
  ownerText: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
});
