import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { showToast } from '../../components/Toast';

export const EditProfileScreen = ({ navigation }) => {
    const { isDark } = useThemeStore();
    const { user, createUserProfile } = useAuthStore();
    const colors = isDark ? darkColors : lightColors;

    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!name.trim()) {
            showToast('Name cannot be empty', 'error');
            return;
        }

        if (name.trim().length < 2) {
            showToast('Name too short', 'error');
            return;
        }

        setLoading(true);
        try {
            const profileData = {
                name: name.trim(),
                phoneNumber: user.phoneNumber
            };

            if (email.trim()) {
                profileData.email = email.trim();
            }

            await createUserProfile(user.uid, profileData);
            showToast('Profile updated successfully', 'success');
            navigation.goBack();
        } catch (error) {
            showToast('Failed to update profile', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <AppHeader
                title="Edit Profile"
                onBack={() => navigation.goBack()}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <InputField
                        label="Mobile Number"
                        value={user?.phoneNumber}
                        editable={false}
                        leftIcon={<Ionicons name="call-outline" size={20} color={colors.textSecondary} />}
                        rightIcon={<Ionicons name="lock-closed-outline" size={16} color={colors.textSecondary} />}
                        style={[styles.input, { opacity: 0.7 }]}
                    />
                    <View style={styles.helperTextContainer}>
                        <Text style={[styles.helperText, { color: colors.textSecondary }]}>
                            Mobile number cannot be changed.
                        </Text>
                    </View>

                    <InputField
                        label="Full Name"
                        value={name}
                        onChangeText={setName}
                        placeholder="Enter your name"
                        leftIcon={<Ionicons name="person-outline" size={20} color={colors.textSecondary} />}
                        style={styles.input}
                        autoFocus
                    />

                    <InputField
                        label="Email Address"
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                        leftIcon={<Ionicons name="mail-outline" size={20} color={colors.textSecondary} />}
                        style={styles.input}
                    />
                </ScrollView>

                <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                    <PrimaryButton
                        title="Update Profile"
                        onPress={handleSave}
                        loading={loading}
                        fullWidth
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: spacing.lg,
    },
    input: {
        marginBottom: spacing.xs,
    },
    helperTextContainer: {
        marginBottom: spacing.lg,
        paddingHorizontal: spacing.xs,
    },
    helperText: {
        fontSize: 12,
    },
    footer: {
        padding: spacing.lg,
        borderTopWidth: StyleSheet.hairlineWidth,
        ...Platform.select({
            web: { boxShadow: '0 -2px 10px rgba(0,0,0,0.05)' },
            default: { elevation: 8 }
        })
    }
});
