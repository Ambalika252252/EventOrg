import React, { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    FadeIn,
    SlideInRight,
    SlideOutLeft
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const SPLASH_IMAGES = [
    require('@/assets/images/splash1.jpg'),
    require('@/assets/images/splash2.jpg'),
    require('@/assets/images/splash3.jpg'),
];

const ONBOARDING_TEXT = [
    { title: 'Welcome to Merashow', subtitle: 'Discover the best events in town.' },
    { title: 'Book Tickets', subtitle: 'Secure your spot with just a few taps.' },
    { title: 'Enjoy the Show', subtitle: 'Carry your tickets and memories with you.' },
];

export default function OnboardingViewer({ onFinish }: { onFinish: () => void }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        if (currentIndex < SPLASH_IMAGES.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            onFinish();
        }
    };

    return (
        <View style={styles.container}>
            <Animated.View
                key={currentIndex}
                entering={SlideInRight.duration(400)}
                exiting={SlideOutLeft.duration(400)}
                style={styles.slide}
            >
                <Image
                    source={SPLASH_IMAGES[currentIndex]}
                    style={styles.image}
                    resizeMode="cover"
                />

                <View style={styles.content}>
                    <Animated.Text entering={FadeIn.delay(200)} style={styles.title}>
                        {ONBOARDING_TEXT[currentIndex].title}
                    </Animated.Text>
                    <Animated.Text entering={FadeIn.delay(400)} style={styles.subtitle}>
                        {ONBOARDING_TEXT[currentIndex].subtitle}
                    </Animated.Text>
                </View>
            </Animated.View>

            {/* Pagination dots */}
            <View style={styles.pagination}>
                {SPLASH_IMAGES.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentIndex === index && styles.activeDot
                        ]}
                    />
                ))}
            </View>

            {/* Navigation Button */}
            <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>
                    {currentIndex === SPLASH_IMAGES.length - 1 ? 'Get Started' : 'Next'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    slide: {
        flex: 1,
        objectFit: 'contain',
        width,
        height,
    },
    image: {
        width,
        height: height * 0.6,
    },
    content: {
        flex: 1,
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        color: '#ccc',
        fontSize: 16,
        textAlign: 'center',
    },
    pagination: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 120,
        alignSelf: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#555',
        marginHorizontal: 5,
    },
    activeDot: {
        backgroundColor: '#5D35B3',
        width: 20,
    },
    button: {
        position: 'absolute',
        bottom: 50,
        alignSelf: 'center',
        backgroundColor: '#5D35B3',
        paddingVertical: 15,
        paddingHorizontal: 60,
        borderRadius: 30,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
