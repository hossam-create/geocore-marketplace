import { Feather, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ListingCard from "@/components/ListingCard";
import Colors from "@/constants/colors";
import { useAppContext, type ListingCategory } from "@/context/AppContext";

const CATEGORIES: { id: ListingCategory; label: string; icon: string }[] = [
  { id: "all", label: "All", icon: "grid" },
  { id: "vehicles", label: "Vehicles", icon: "truck" },
  { id: "electronics", label: "Electronics", icon: "cpu" },
  { id: "real-estate", label: "Real Estate", icon: "home" },
  { id: "fashion", label: "Fashion", icon: "shopping-bag" },
  { id: "furniture", label: "Furniture", icon: "box" },
  { id: "sports", label: "Sports", icon: "activity" },
  { id: "services", label: "Services", icon: "briefcase" },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const { listings, user } = useAppContext();
  const [activeCategory, setActiveCategory] = useState<ListingCategory>("all");

  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;

  const featured = listings.filter((l) => l.isFeatured);
  const auctions = listings.filter((l) => l.isAuction);
  const filtered =
    activeCategory === "all"
      ? listings
      : listings.filter((l) => l.category === activeCategory);

  const handleCategoryPress = (cat: ListingCategory) => {
    Haptics.selectionAsync();
    setActiveCategory(cat);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 12,
            backgroundColor: colors.backgroundSecondary,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.greeting, { color: colors.textTertiary }]}>
              Good morning,
            </Text>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user.name.split(" ")[0]}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push("/notifications")}
              style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
            >
              <Ionicons name="notifications-outline" size={22} color={colors.text} />
            </Pressable>
            <Pressable
              onPress={() => router.push("/search")}
              style={({ pressed }) => [
                styles.searchPill,
                { backgroundColor: colors.backgroundTertiary },
                pressed && styles.pressed,
              ]}
            >
              <Feather name="search" size={14} color={colors.textSecondary} />
              <Text style={[styles.searchText, { color: colors.textTertiary }]}>
                Search listings...
              </Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => handleCategoryPress(cat.id)}
              style={({ pressed }) => [
                styles.catChip,
                {
                  backgroundColor:
                    activeCategory === cat.id ? colors.tint : colors.backgroundTertiary,
                },
                pressed && styles.pressed,
              ]}
            >
              <Feather
                name={cat.icon as any}
                size={13}
                color={activeCategory === cat.id ? "#fff" : colors.textSecondary}
              />
              <Text
                style={[
                  styles.catLabel,
                  {
                    color: activeCategory === cat.id ? "#fff" : colors.textSecondary,
                  },
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.scroll}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeCategory === "all" && (
          <>
            <SectionHeader title="Live Auctions" icon="zap" onSeeAll={() => {}} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {auctions.map((l) => (
                <ListingCard key={l.id} listing={l} compact />
              ))}
            </ScrollView>

            <SectionHeader title="Featured" icon="star" onSeeAll={() => {}} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {featured.map((l) => (
                <ListingCard key={l.id} listing={l} compact />
              ))}
            </ScrollView>

            <SectionHeader title="Recent Listings" icon="clock" onSeeAll={() => {}} />
          </>
        )}

        {filtered.map((l) => (
          <ListingCard key={l.id} listing={l} />
        ))}

        <View style={{ height: isWeb ? 34 : 100 }} />
      </ScrollView>
    </View>
  );
}

function SectionHeader({
  title,
  icon,
  onSeeAll,
}: {
  title: string;
  icon: string;
  onSeeAll: () => void;
}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <Feather name={icon as any} size={15} color={colors.tint} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      </View>
      <Pressable onPress={onSeeAll}>
        <Text style={[styles.seeAll, { color: colors.tint }]}>See all</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    paddingBottom: 0,
  },
  headerTop: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
  },
  greeting: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  userName: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  searchPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  searchText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  categoryScroll: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  catChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  catLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  seeAll: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  horizontalList: {
    paddingRight: 16,
    marginBottom: 20,
  },
  pressed: {
    opacity: 0.8,
  },
});
