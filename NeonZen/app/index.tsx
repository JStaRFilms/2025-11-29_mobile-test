import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/ThemedView';
import { NeonButton } from '@/components/NeonButton';
import { Title, Subtitle } from '@/components/Typography';
import { Activity, Zap, Wind } from 'lucide-react-native';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <ThemedView style={styles.container}>
            <View style={styles.header}>
                <Title>NEON ZEN</Title>
                <Subtitle>Cyberpunk Mindfulness</Subtitle>
            </View>

            <View style={styles.menu}>
                <NeonButton
                    title="PULSE"
                    color="#00f3ff"
                    icon={<Activity color="#00f3ff" size={24} />}
                    onPress={() => router.push('/pulse')}
                    style={styles.button}
                />
                <NeonButton
                    title="FOCUS"
                    color="#ff00ff"
                    icon={<Zap color="#ff00ff" size={24} />}
                    onPress={() => router.push('/focus')}
                    style={styles.button}
                />
                <NeonButton
                    title="FLOW"
                    color="#00ff9d"
                    icon={<Wind color="#00ff9d" size={24} />}
                    onPress={() => router.push('/flow')}
                    style={styles.button}
                />
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 60,
    },
    menu: {
        gap: 20,
    },
    button: {
        width: '100%',
    },
});
