import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import React from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";
import { Colors } from "../../constants/theme";

interface SuggestionCardProps {
    title: string;
    date: string;
    time: string;
    location: string;
    price: string;
    image: any;
}

const SuggestionCard = ({ title, date, time, location, price, image }: SuggestionCardProps) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
        <View style={styles.imageContainer}>
            <Image source={image} style={styles.image} />
            <View style={styles.priceBadge}>
                <Text style={styles.priceText}>{price}</Text>
            </View>
        </View>
        <View style={styles.content}>
            <Text style={styles.dateTime}>
                {date} • {time}
            </Text>
            <Text variant="titleMedium" style={styles.title} numberOfLines={2}>
                {title}
            </Text>
            <View style={styles.locationContainer}>
                <FontAwesomeIcon icon={faLocationDot as any} size={12} color="rgba(33, 6, 91, 0.4)" />
                <Text style={styles.location} numberOfLines={1}>
                    {location}
                </Text>
            </View>
        </View>
    </TouchableOpacity>
);

export default function Suggestion() {
    const suggestions = [
        {
            title: "Sunburn Festival: Goa 2026",
            date: "Dec 27, 2025",
            time: "4:00 PM",
            location: "Vagator, Goa",
            price: "₹2,500",
            image: require("../../assets/images/crowd.webp"),
        },
        {
            title: "Comic Con India - Mumbai",
            date: "Feb 12, 2026",
            time: "10:00 AM",
            location: "NESCO, Mumbai",
            price: "₹999",
            image: require("../../assets/images/crowd.webp"),
        },
        {
            title: "Lollapalooza India",
            date: "Jan 24, 2026",
            time: "1:00 PM",
            location: "Mahalaxmi Racecourse",
            price: "₹5,999",
            image: require("../../assets/images/crowd.webp"),
        },
    ];

    return (
        <View style={styles.section}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                decelerationRate="fast"
                snapToInterval={236} // card width + margin
            >
                {suggestions.map((item, index) => (
                    <SuggestionCard key={index} {...item} />
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        marginTop: 5,
        marginBottom: 16,
    },
    scrollContent: {
        paddingRight: 24,
        paddingBottom: 10, // for shadow
    },
    card: {
        width: 220,
        backgroundColor: Colors.background,
        borderRadius: 20,
        marginRight: 16,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: Colors.border,
    },
    imageContainer: {
        height: 140,
        width: "100%",
        position: "relative",
    },
    image: {
        height: "100%",
        width: "100%",
        resizeMode: "cover",
    },
    priceBadge: {
        position: "absolute",
        bottom: 10,
        right: 10,
        backgroundColor: Colors.button_secondary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    priceText: {
        color: Colors.text_light,
        fontSize: 12,
        fontWeight: "bold",
    },
    content: {
        padding: 14,
    },
    dateTime: {
        fontSize: 11,
        fontWeight: "600",
        color: Colors.button_secondary,
        marginBottom: 6,
        textTransform: "uppercase",
    },
    title: {
        fontSize: 16,
        fontWeight: "700",
        color: Colors.title,
        marginBottom: 8,
        lineHeight: 22,
    },
    locationContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    location: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 4,
    },
});
