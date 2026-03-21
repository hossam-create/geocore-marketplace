import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import {
  type ListingCategory,
  type ListingCondition,
  useAppContext,
} from "@/context/AppContext";

const CATEGORIES: { id: ListingCategory; label: string; icon: string }[] = [
  { id: "vehicles", label: "Vehicles", icon: "truck" },
  { id: "electronics", label: "Electronics", icon: "cpu" },
  { id: "real-estate", label: "Real Estate", icon: "home" },
  { id: "fashion", label: "Fashion", icon: "shopping-bag" },
  { id: "furniture", label: "Furniture", icon: "box" },
  { id: "sports", label: "Sports", icon: "activity" },
  { id: "services", label: "Services", icon: "briefcase" },
];

const CONDITIONS: { id: ListingCondition; label: string }[] = [
  { id: "new", label: "Brand New" },
  { id: "like-new", label: "Like New" },
  { id: "good", label: "Good" },
  { id: "fair", label: "Fair" },
  { id: "poor", label: "For Parts" },
];

export default function SellScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const { addListing, user } = useAppContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState(user.location);
  const [category, setCategory] = useState<ListingCategory>("electronics");
  const [condition, setCondition] = useState<ListingCondition>("good");
  const [isAuction, setIsAuction] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim() || (!price.trim() && !isAuction)) {
      Alert.alert("Missing fields", "Please fill in all required fields.");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsSubmitting(true);

    try {
      await addListing({
        title: title.trim(),
        description: description.trim(),
        price: isAuction ? 0 : parseFloat(price) || 0,
        category,
        condition,
        location: location.trim() || user.location,
        sellerId: user.id,
        sellerName: user.name,
        isAuction,
        auctionType: isAuction ? "standard" : undefined,
        auctionEndsAt: isAuction
          ? new Date(Date.now() + 86400000 * 3).toISOString()
          : undefined,
        currentBid: isAuction ? 0 : undefined,
        bidCount: isAuction ? 0 : undefined,
        tags: [],
        isFeatured: false,
      });

      Alert.alert(
        "Listing Published!",
        "Your item is now live and visible to buyers.",
        [{ text: "View Listings", onPress: () => router.push("/") }]
      );

      setTitle("");
      setDescription("");
      setPrice("");
      setIsAuction(false);
    } finally {
      setIsSubmitting(false);
    }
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Post a Listing
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textTertiary }]}>
          Reach thousands of buyers in the GCC
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.uploadArea,
            { backgroundColor: colors.backgroundTertiary, borderColor: colors.border },
          ]}
        >
          <Feather name="camera" size={28} color={colors.textTertiary} />
          <Text style={[styles.uploadText, { color: colors.textTertiary }]}>
            Add Photos
          </Text>
          <Text style={[styles.uploadHint, { color: colors.textTertiary }]}>
            Up to 10 photos
          </Text>
        </View>

        <FormSection label="Title *">
          <TextInput
            style={[
              styles.textInput,
              { color: colors.text, backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
            ]}
            placeholder="What are you selling?"
            placeholderTextColor={colors.textTertiary}
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />
        </FormSection>

        <FormSection label="Description *">
          <TextInput
            style={[
              styles.textInput,
              styles.textArea,
              { color: colors.text, backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
            ]}
            placeholder="Describe your item in detail — condition, history, reason for selling..."
            placeholderTextColor={colors.textTertiary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            maxLength={1000}
          />
        </FormSection>

        <FormSection label="Category">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => {
                  Haptics.selectionAsync();
                  setCategory(cat.id);
                }}
                style={[
                  styles.chip,
                  {
                    backgroundColor:
                      category === cat.id ? colors.tint : colors.backgroundTertiary,
                  },
                ]}
              >
                <Feather name={cat.icon as any} size={13} color={category === cat.id ? "#fff" : colors.textSecondary} />
                <Text
                  style={[
                    styles.chipLabel,
                    { color: category === cat.id ? "#fff" : colors.textSecondary },
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </FormSection>

        <FormSection label="Condition">
          <View style={styles.conditionRow}>
            {CONDITIONS.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => {
                  Haptics.selectionAsync();
                  setCondition(c.id);
                }}
                style={[
                  styles.conditionChip,
                  {
                    backgroundColor:
                      condition === c.id ? colors.tint : colors.backgroundTertiary,
                    borderColor: condition === c.id ? colors.tint : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.conditionLabel,
                    { color: condition === c.id ? "#fff" : colors.textSecondary },
                  ]}
                >
                  {c.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </FormSection>

        <View
          style={[
            styles.auctionToggle,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <View>
            <Text style={[styles.toggleLabel, { color: colors.text }]}>
              List as Auction
            </Text>
            <Text style={[styles.toggleHint, { color: colors.textTertiary }]}>
              Buyers bid on your item
            </Text>
          </View>
          <Switch
            value={isAuction}
            onValueChange={(v) => {
              Haptics.selectionAsync();
              setIsAuction(v);
            }}
            trackColor={{ false: colors.border, true: colors.tint }}
            thumbColor="#fff"
          />
        </View>

        {!isAuction && (
          <FormSection label="Price (AED) *">
            <TextInput
              style={[
                styles.textInput,
                { color: colors.text, backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
              ]}
              placeholder="0"
              placeholderTextColor={colors.textTertiary}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </FormSection>
        )}

        <FormSection label="Location">
          <TextInput
            style={[
              styles.textInput,
              { color: colors.text, backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
            ]}
            placeholder="City, Country"
            placeholderTextColor={colors.textTertiary}
            value={location}
            onChangeText={setLocation}
          />
        </FormSection>

        <Pressable
          onPress={handleSubmit}
          disabled={isSubmitting}
          style={({ pressed }) => [
            styles.submitBtn,
            { backgroundColor: colors.tint, opacity: pressed || isSubmitting ? 0.8 : 1 },
          ]}
        >
          <Feather name="check" size={18} color="#fff" />
          <Text style={styles.submitText}>
            {isSubmitting ? "Publishing..." : "Publish Listing"}
          </Text>
        </Pressable>

        <View style={{ height: isWeb ? 34 : 100 }} />
      </ScrollView>
    </View>
  );
}

function FormSection({ label, children }: { label: string; children: React.ReactNode }) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  return (
    <View style={styles.formSection}>
      <Text style={[styles.formLabel, { color: colors.textSecondary }]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  headerSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  scroll: { flex: 1 },
  content: {
    padding: 16,
    gap: 16,
  },
  uploadArea: {
    height: 140,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  uploadText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  uploadHint: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  formSection: {
    gap: 8,
  },
  formLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  chipRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  conditionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  conditionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  conditionLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  auctionToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  toggleLabel: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  toggleHint: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  submitText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
});
