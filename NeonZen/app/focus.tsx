import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { ThemedView } from '@/components/ThemedView';
import { Title, Subtitle } from '@/components/Typography';
import * as Haptics from 'expo-haptics';
import { Play, Pause, RotateCcw } from 'lucide-react-native';

export default function FocusScreen() {
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsActive(false);
        setTimeLeft(25 * 60);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <ThemedView style={styles.container}>
            <Stack.Screen options={{ title: 'Focus', headerTransparent: true, headerTintColor: '#fff' }} />

            <View style={styles.timerContainer}>
                <Title style={styles.timeDisplay}>{formatTime(timeLeft)}</Title>
                <Subtitle style={styles.status}>{isActive ? 'SYSTEM ACTIVE' : 'SYSTEM PAUSED'}</Subtitle>
            </View>

            <View style={styles.controls}>
                <TouchableOpacity onPress={toggleTimer} style={styles.controlButton}>
                    {isActive ? <Pause color="#ff00ff" size={40} /> : <Play color="#ff00ff" size={40} />}
                </TouchableOpacity>

                <TouchableOpacity onPress={resetTimer} style={[styles.controlButton, styles.resetButton]}>
                    <RotateCcw color="#fff" size={24} />
                </TouchableOpacity>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: 80,
    },
    timeDisplay: {
        fontSize: 80,
        color: '#ff00ff',
        textShadowColor: '#ff00ff',
        textShadowRadius: 20,
        fontVariant: ['tabular-nums'],
    },
    status: {
        color: '#ff00ff',
        opacity: 0.7,
        letterSpacing: 4,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 40,
    },
    controlButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#ff00ff',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 0, 255, 0.1)',
    },
    resetButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderColor: '#fff',
        backgroundColor: 'transparent',
    },
});
