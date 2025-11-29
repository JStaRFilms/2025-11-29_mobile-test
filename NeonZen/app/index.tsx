import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useGameStore } from '@/store/gameStore';
import { useState, useEffect } from 'react';

const CHALLENGES = [
    "Red Coffee Mug",
    "House Plant",
    "Computer Keyboard",
    "Pair of Shoes",
    "Wristwatch",
    "Water Bottle",
    "Blue Pen",
    "Sunglasses"
];

export default function HomeScreen() {
    const router = useRouter();
    const { xp, level, history } = useGameStore();
    const [todaysChallenge, setTodaysChallenge] = useState("");

    useEffect(() => {
        const randomChallenge = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
        setTodaysChallenge(randomChallenge);
    }, []);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.appName}>LensLife</Text>
                <View style={styles.levelBadge}>
                    <Text style={styles.levelText}>Lvl {level}</Text>
                </View>
            </View>

            <View style={styles.statsContainer}>
                <Text style={styles.xpText}>{xp} XP</Text>
                <Text style={styles.xpLabel}>Total Experience</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Daily Hunt</Text>
                <Text style={styles.challengeItem}>{todaysChallenge}</Text>
                <Text style={styles.cardSubtitle}>Find this item to earn 100 XP</Text>

                <TouchableOpacity
                    style={styles.startButton}
                    onPress={() => router.push({ pathname: "/camera", params: { challenge: todaysChallenge } })}
                >
                    <Text style={styles.startButtonText}>Start Hunt</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.historyContainer}>
                <Text style={styles.sectionTitle}>Recent Finds</Text>
                {history.length === 0 ? (
                    <Text style={styles.emptyText}>No items found yet. Start hunting!</Text>
                ) : (
                    history.slice().reverse().map((item: string, index: number) => (
                        <View key={index} style={styles.historyItem}>
                            <Text style={styles.historyText}>✅ Found: {item}</Text>
                        </View>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#121212',
        padding: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    appName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 1,
    },
    levelBadge: {
        backgroundColor: '#333',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#4CAF50',
    },
    levelText: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 16,
    },
    statsContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    xpText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#fff',
    },
    xpLabel: {
        color: '#888',
        fontSize: 14,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    card: {
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 25,
        marginBottom: 30,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    cardTitle: {
        color: '#aaa',
        fontSize: 14,
        textTransform: 'uppercase',
        marginBottom: 10,
    },
    challengeItem: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
        textAlign: 'center',
    },
    cardSubtitle: {
        color: '#666',
        marginBottom: 25,
    },
    startButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        width: '100%',
        alignItems: 'center',
    },
    startButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    historyContainer: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 15,
    },
    emptyText: {
        color: '#666',
        fontStyle: 'italic',
    },
    historyItem: {
        backgroundColor: '#1E1E1E',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
    },
    historyText: {
        color: '#ddd',
        fontSize: 16,
    },
});
