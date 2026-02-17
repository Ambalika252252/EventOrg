import { useAuth } from '../../contexts/auth-context';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CURVE_HEIGHT = 80;

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { signIn } = useAuth();
    const navigation = useNavigation<any>();

    const handleLogin = async () => {
        if (!email || !password) return;

        setIsLoading(true);
        try {
            await signIn(email, password);
        } catch (error) {
            console.error('Login failed:', error);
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
                            <Text style={styles.welcomeText}>Welcome Back!</Text>
                            <Text style={styles.welcomeTextDescription}>Please Login to your account</Text>
                        </View>

                        <View style={styles.formContent}>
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

                            {/* Forgot Password */}
                            <TouchableOpacity style={styles.forgotPassword}>
                                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                            </TouchableOpacity>

                            {/* Login Button */}
                            <Button
                                mode="contained"
                                onPress={handleLogin}
                                loading={isLoading}
                                disabled={isLoading || !email || !password}
                                style={styles.loginButton}
                                contentStyle={styles.loginButtonContent}
                                labelStyle={styles.loginButtonLabel}
                            >
                                Login
                            </Button>

                            {/* Divider */}
                            <View style={styles.dividerContainer}>
                                <View style={styles.dividerLine} />
                                <Text style={styles.dividerText}>Or continue with</Text>
                                <View style={styles.dividerLine} />
                            </View>

                            {/* Social Login Buttons */}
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
                            </TouchableOpacity>

                            {/* Sign Up Link */}
                            <View style={styles.signupContainer}>
                                <Text style={styles.signupText}>{"Don't have an account? "}</Text>
                                <TouchableOpacity onPress={() => navigation.navigate('signup')}>
                                    <Text style={styles.signupLink}>Sign Up</Text>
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
        backgroundColor: Colors.background,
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
        backgroundColor: Colors.background_opacity, // Purple at 40% opacity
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
        backgroundColor: Colors.background,
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    welcomeText: {
        color: Colors.primary,
        fontSize: 24,
        fontWeight: 'bold',
    },
    welcomeTextDescription: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.secondary,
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
        backgroundColor: Colors.backgroundInput,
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
        backgroundColor: Colors.primary,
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
        color: '#21065ba6',
        fontSize: 14,
        fontWeight: '600',
    },
});
