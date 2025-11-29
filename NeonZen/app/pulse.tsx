import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { Title, Body } from '@/components/Typography';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    withSequence,
    runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';

export default function PulseScreen() {
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0.3);

    const triggerHaptic = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    useEffect(() => {
        const duration = 4000; // 4 seconds inhale, 4 seconds exhale

        scale.value = withRepeat(
            withSequence(
                withTiming(2.5, { duration, easing: Easing.inOut(Easing.ease) }, () => runOnJS(triggerHaptic)()),
                withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }, () => runOnJS(triggerHaptic)())
            ),
            -1,
            true
        );

        opacity.value = withRepeat(
            withSequence(
                withTiming(0.8, { duration, easing: Easing.inOut(Easing.ease) }),
                withTiming(0.3, { duration, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            opacity: opacity.value,
        };
    });

    return (
        <ThemedView style={styles.container}>
            <Stack.Screen options={{ title: 'Pulse', headerTransparent: true, headerTintColor: '#fff' }} />

            <View style={styles.content}>
                <Title style={styles.label}>BREATHE</Title>
                <View style={styles.circleContainer}>
                    <Animated.View style={[styles.circle, animatedStyle]} />
                    <View style={styles.core} />
                </View>
                <Body style={styles.instruction}>Sync your breath with the light.</Body>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        marginBottom: 60,
        color: '#00f3ff',
    },
    circleContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 300,
        height: 300,
    },
    circle: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#00f3ff',
        shadowColor: '#00f3ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 20,
    },
    core: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#fff',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
    },
    instruction: {
        marginTop: 60,
        opacity: 0.7,
    },
});
