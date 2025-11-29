import React, { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Stack } from 'expo-router';
import { ThemedView } from '@/components/ThemedView';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    withDelay,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const FloatingShape = ({ delay, color, size }: { delay: number; color: string; size: number }) => {
    const translateY = useSharedValue(0);
    const translateX = useSharedValue(0);

    useEffect(() => {
        translateY.value = withDelay(
            delay,
            withRepeat(
                withTiming(height / 2, { duration: 5000 + Math.random() * 3000, easing: Easing.inOut(Easing.sin) }),
                -1,
                true
            )
        );
        translateX.value = withDelay(
            delay,
            withRepeat(
                withTiming(width / 2, { duration: 7000 + Math.random() * 3000, easing: Easing.inOut(Easing.cos) }),
                -1,
                true
            )
        );
    }, []);

    const style = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }, { translateX: translateX.value }],
        };
    });

    return (
        <Animated.View
            style={[
                styles.shape,
                {
                    backgroundColor: color,
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                },
                style,
            ]}
        />
    );
};

export default function FlowScreen() {
    return (
        <ThemedView style={styles.container}>
            <Stack.Screen options={{ title: 'Flow', headerTransparent: true, headerTintColor: '#fff' }} />

            <FloatingShape delay={0} color="#00ff9d" size={100} />
            <FloatingShape delay={1000} color="#00f3ff" size={150} />
            <FloatingShape delay={2000} color="#ff00ff" size={80} />

            <BlurView intensity={30} style={StyleSheet.absoluteFill} tint="dark" />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shape: {
        position: 'absolute',
        opacity: 0.6,
        shadowOpacity: 0.8,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 0 },
    },
});
