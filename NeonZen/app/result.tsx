import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGameStore } from '@/store/gameStore';
import { useEffect } from 'react';

export default function ResultScreen() {
    const { result, imageUri, challenge } = useLocalSearchParams<{ result: string, imageUri: string, challenge: string }>();
    const router = useRouter();
    const { addXp, addToHistory } = useGameStore();

    const parsedResult = result ? JSON.parse(result) : null;
    const isSuccess = parsedResult?.match === true;

    const handleContinue = () => {
        if (isSuccess) {
            addXp(100);
            addToHistory(challenge || "Unknown Item");
            router.replace("/");
        } else {
            router.back();
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Image source={{ uri: imageUri }} style={styles.image} />

            <View style={styles.content}>
                <Text style={[styles.title, { color: isSuccess ? '#4CAF50' : '#F44336' }]}>
                    {isSuccess ? "Mission Accomplished!" : "Mission Failed"}
                </Text>

                <Text style={styles.comment}>
                    "{parsedResult?.comment || "No comment from AI."}"
                </Text>

                <View style={styles.stats}>
                    <Text style={styles.statText}>Confidence: {Math.round((parsedResult?.confidence || 0) * 100)}%</Text>
                </View>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: isSuccess ? '#4CAF50' : '#F44336' }]}
                    onPress={handleContinue}
                >
                    <Text style={styles.buttonText}>
                        {isSuccess ? "Collect 100 XP" : "Try Again"}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#1a1a1a',
        paddingBottom: 40,
    },
    image: {
        width: '100%',
        height: 400,
        resizeMode: 'cover',
    },
    content: {
        padding: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    comment: {
        fontSize: 18,
        color: '#ddd',
        textAlign: 'center',
        marginBottom: 20,
        fontStyle: 'italic',
        lineHeight: 24,
    },
    stats: {
        marginBottom: 30,
        padding: 10,
        backgroundColor: '#333',
        borderRadius: 8,
    },
    statText: {
        color: '#aaa',
    },
    button: {
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        elevation: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
