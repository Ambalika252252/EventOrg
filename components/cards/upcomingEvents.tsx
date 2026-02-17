import { faCalendarDays, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { Button, Text } from "react-native-paper";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Colors } from "../../constants/theme";

interface UpcomingEveCardProps {
    title: string;
    date: string;
    time: string;
    location: string;
    price: string;
    image: any;
}

const UpcomingEventsCard = ({ title, date, time, location, price, image }: UpcomingEveCardProps) => {
    return (
        <TouchableOpacity style={styles.container} activeOpacity={0.9}>
            <View style={styles.innerContainer}>
                {/* Event Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={require("../../assets/images/crowd.webp")}
                        style={styles.image}
                    />
                    <View style={styles.dateBadge}>
                        <Text style={styles.dateBadgeText}>15</Text>
                        <Text style={styles.dateMonthText}>MAR</Text>
                    </View>
                </View>

                {/* Content Section */}
                <View style={styles.content}>
                    <Text variant="titleMedium" style={styles.eventTitle} numberOfLines={1}>
                        Mumbai Art Festival: 2026
                    </Text>

                    <View style={styles.infoRow}>
                        <FontAwesomeIcon icon={faCalendarDays as any} size={12} color="#5D35B3" />
                        <Text style={styles.infoText}>Sunday, 10:00 AM</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <FontAwesomeIcon icon={faLocationDot as any} size={12} color="#5D35B3" />
                        <Text style={styles.infoText} numberOfLines={1}>Jio World Convention Centre, BKC</Text>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.priceText}>From ₹499</Text>
                        <Button
                            mode="contained"
                            onPress={() => { }}
                            style={styles.bookButton}
                            labelStyle={styles.bookButtonLabel}
                        >
                            Book Now
                        </Button>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

export default function UpcomingEvents() {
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
                    <UpcomingEventsCard key={index} {...item} />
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

    container: {
        backgroundColor: Colors.backgroundlight,
        borderRadius: 18,
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: Colors.border,
        marginRight: 16,
    },
    innerContainer: {
        flexDirection: "row",
        padding: 12,
    },
    imageContainer: {
        width: 100,
        height: 110,
        borderRadius: 12,
        backgroundColor: Colors.border,
        position: "relative",
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    dateBadge: {
        position: "absolute",
        top: 8,
        left: 8,
        backgroundColor: Colors.backgroundlight,
        paddingVertical: 4,
        paddingHorizontal: 6,
        borderRadius: 6,
        alignItems: "center",
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    dateBadgeText: {
        fontSize: 12,
        fontWeight: "bold",
        color: Colors.accent,
    },
    dateMonthText: {
        fontSize: 8,
        fontWeight: "600",
        color: Colors.accent,
    },
    content: {
        flex: 1,
        paddingLeft: 12,
        justifyContent: "space-between",
    },
    eventTitle: {
        fontWeight: "700",
        color: Colors.title,
        marginBottom: 6,
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 4,
    },
    infoText: {
        fontSize: 12,
        color: Colors.text_dark,
        marginLeft: 6,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 8,
    },
    priceText: {
        fontSize: 14,
        fontWeight: "700",
        color: Colors.title,
    },
    bookButton: {
        backgroundColor: Colors.button_secondary,
        borderRadius: 8,
        height: 32,
        justifyContent: "center",
    },
    bookButtonLabel: {
        fontSize: 11,
        marginHorizontal: 8,
        marginVertical: 0,
        color: Colors.background,
        fontWeight: "700",
    },
});