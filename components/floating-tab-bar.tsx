import { Colors } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import { faCalendarDays, faCircleUser, faRainbow, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const TABS = [
    { name: 'index', label: 'Home', icon: faRainbow },
    { name: 'events', label: 'Events', icon: faCalendarDays },
    { name: 'profile', label: 'Profile', icon: faCircleUser },
];

export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const activeIndex = state.index;
    const activeTab = TABS[activeIndex];

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handlePress = (routeName: string, isFocused: boolean) => {
        const event = navigation.emit({
            type: 'tabPress',
            target: routeName,
            canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(routeName);
        }
        setIsOpen(false);
    };

    const menuStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateY: withSpring(isOpen ? 0 : 100) },
                { scale: withSpring(isOpen ? 1 : 0) },
            ],
            opacity: withTiming(isOpen ? 1 : 0),
        };
    });

    const buttonStyle = useAnimatedStyle(() => {
        return {
            transform: [{ rotate: withSpring(isOpen ? '45deg' : '0deg') }],
        };
    });

    return (
        <View style={styles.container} pointerEvents="box-none">
            {/* Menu items */}
            <Animated.View style={[styles.menu, menuStyle, { backgroundColor: 'transparent' }]}>
                {TABS.map((tab, index) => {
                    const isFocused = activeIndex === index;
                    return (
                        <TouchableOpacity
                            key={tab.name}
                            onPress={() => handlePress(tab.name, isFocused)}
                            style={styles.menuItem}
                        >

                            <Text style={[styles.menuLabel, { color: isFocused ? theme.tint : theme.text }]}>
                                {tab.label}
                            </Text>

                            <View style={[styles.iconContainer, isFocused && { backgroundColor: theme.tint + '20' }]}>
                                <FontAwesomeIcon
                                    icon={tab.icon as any}
                                    size={20}
                                    color={isFocused ? theme.tint : theme.tabIconDefault}
                                />
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </Animated.View>

            {/* Main Floating Button */}
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={toggleMenu}
                style={[styles.mainButton, { backgroundColor: theme.tint }]}
            >
                <Animated.View style={buttonStyle}>
                    <FontAwesomeIcon
                        icon={(isOpen ? faXmark : activeTab.icon) as any}
                        size={24}
                        color="white"
                    />
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        zIndex: 1000,
    },
    mainButton: {
        width: 65,
        height: 65,
        borderRadius: 32.5,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 0.65,
    },
    menu: {
        marginBottom: 15,
        borderRadius: 20,
        padding: 10,
        elevation: 5,
        shadowColor: '#cfcfcfff',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.20,
        shadowRadius: 0.84,
        width: 150,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        justifyContent: 'flex-end',
        backgroundColor: '#eaeceeff',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 15,
        marginRight: 15
    },
    menuLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
});
