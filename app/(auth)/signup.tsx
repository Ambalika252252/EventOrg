import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../contexts/auth-context';

import { useState } from 'react';
import {
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StyleSheet, TouchableOpacity, View
} from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CURVE_HEIGHT = 80;

export default function Signup() {
    const navigation = useNavigation<any>();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { signUp } = useAuth();

    const handleSignUp = async () => {
        if (!email || !password || !name || password !== confirmPassword) return;

        setIsLoading(true);
        try {
            await signUp(email, password);
        } catch (error) {
            console.error('Sign up failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView style={styles.scrollView} bounces={false}>
                <View style={styles.content}>
                    {/* Background image section */}
                    <View style={styles.imageContainer}>
                        <Image
                            source={require('../../assets/images/crowd.webp')}
                            style={styles.logo}
                        />
                        {/* Colored overlay */}
                        <View style={styles.imageOverlay} />
                    </View>

                    {/* Wave curve overlay */}
                    <View style={styles.curveContainer}>
                        <Svg
                            width={SCREEN_WIDTH}
                            height={CURVE_HEIGHT}
                            viewBox={`0 0 ${SCREEN_WIDTH} ${CURVE_HEIGHT}`}
                        >
                            <Path
                                d={`
                  M 0 ${CURVE_HEIGHT}
                  L 0 ${CURVE_HEIGHT * 0.95}
                  Q ${SCREEN_WIDTH * 0.85} ${CURVE_HEIGHT * 0.15}, ${SCREEN_WIDTH} ${CURVE_HEIGHT * 0.92}
                  L ${SCREEN_WIDTH} ${CURVE_HEIGHT}
                  Z
                `}
                                fill="#ffffff"
                            />
                        </Svg>
                    </View>

                    {/* Form container */}
                    <View style={styles.formContainer}>
                        {/* User/Vendor Toggle */}
                        <View style={styles.welcomeTextContainer}>
                            <Text style={styles.welcomeText}>Sign Up</Text>
                            <Text style={styles.welcomeTextDescription}>Please register your account</Text>
                        </View>

                        <View style={styles.formContent}>
                            {/* Name Field */}
                            <Text style={styles.label}>Username</Text>
                            <TextInput
                                placeholder="Enter your name"
                                value={name}
                                onChangeText={setName}
                                mode="flat"
                                style={styles.input}
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                contentStyle={styles.inputContent}
                            />

                            {/* Email Field */}
                            <Text style={styles.label}>Email Address</Text>
                            <TextInput
                                placeholder="Enter your email"
                                value={email}
                                onChangeText={setEmail}
                                mode="flat"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                style={styles.input}
                                underlineColor="transparent"
                                activeUnderlineColor="transparent"
                                contentStyle={styles.inputContent}
                            />

                            {/* Password Field */}
                            <Text style={styles.label}>Password</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    placeholder="Enter your password"
                                    value={password}
                                    onChangeText={setPassword}
                                    mode="flat"
                                    secureTextEntry={!showPassword}
                                    style={[styles.input, styles.passwordInput]}
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    contentStyle={styles.inputContent}
                                />
                                <Pressable
                                    style={styles.eyeIcon}
                                    onPress={() => setShowPassword(!showPassword)}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                                        size={22}
                                        color="#888"
                                    />
                                </Pressable>
                            </View>

                            <Text style={styles.label}>Confirm Password</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    mode="flat"
                                    secureTextEntry={!showPassword}
                                    style={[styles.input, styles.passwordInput]}
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    contentStyle={styles.inputContent}
                                />
                                <Pressable
                                    style={styles.eyeIcon}
                                    onPress={() => setShowPassword(!showPassword)}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                                        size={22}
                                        color="#888"
                                    />
                                </Pressable>
                            </View>


                            {/* Sign Up Button */}
                            <Button
                                mode="contained"
                                onPress={handleSignUp}
                                loading={isLoading}
                                disabled={isLoading || !email || !password || !name || password !== confirmPassword}
                                style={styles.loginButton}
                                contentStyle={styles.loginButtonContent}
                                labelStyle={styles.loginButtonLabel}
                            >
                                Sign Up
                            </Button>

                            {/* Divider */}
                            {/* <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or continue with</Text>
                <View style={styles.dividerLine} />
              </View> */}

                            {/* Social Login Buttons
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-apple" size={20} color="#000" />
                <Text style={styles.socialButtonText}>Continue with Apple</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <Image
                  source={{
                    uri: 'https://www.google.com/favicon.ico',
                  }}
                  style={styles.googleIcon}
                />
                <Text style={styles.socialButtonText}>Continue with Google</Text>
              </TouchableOpacity> */}

                            {/* Sign Up Link */}
                            <View style={styles.signupContainer}>
                                <Text style={styles.signupText}>{"Already have an account? "}</Text>
                                <TouchableOpacity onPress={() => navigation.navigate('login')}>
                                    <Text style={styles.signupLink}>Sign In</Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        flex: 1,
    },
    imageContainer: {
        width: '100%',
        height: 280,
        overflow: 'hidden',
    },
    logo: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(93, 53, 179, 0.28)', // Purple at 40% opacity
    },
    curveContainer: {
        marginTop: -CURVE_HEIGHT,
        zIndex: 1,
    },
    formContent: {
        marginTop: 24,
    },
    formContainer: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    welcomeText: {
        color: 'rgba(33, 6, 91, 0.65)',
        fontSize: 24,
        fontWeight: 'bold',
    },
    welcomeTextDescription: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
    welcomeTextContainer: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        marginBottom: 16,
        height: 52,
    },
    inputContent: {
        paddingHorizontal: 16,
    },
    passwordContainer: {
        position: 'relative',
    },
    passwordInput: {
        paddingRight: 50,
    },
    eyeIcon: {
        position: 'absolute',
        right: 16,
        top: 15,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 20,
        marginTop: -8,
    },
    forgotPasswordText: {
        color: '#333',
        fontSize: 13,
        fontWeight: '500',
    },
    loginButton: {
        backgroundColor: 'rgba(33, 6, 91, 0.65)',
        borderRadius: 15,
        marginBottom: 24,
    },
    loginButtonContent: {
        paddingVertical: 8,
    },
    loginButtonLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#ddd',
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#666',
        fontSize: 13,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 15,
        paddingVertical: 14,
        marginBottom: 12,
        gap: 10,
    },
    socialButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },
    googleIcon: {
        width: 20,
        height: 20,
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 16,
    },
    signupText: {
        color: '#666',
        fontSize: 14,
    },
    signupLink: {
        color: 'rgba(33, 6, 91, 0.65)',
        fontSize: 14,
        fontWeight: '600',
    },
});
