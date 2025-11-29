import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState, useRef } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { analyzeImage } from '@/services/ai';

export default function CameraScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<CameraView>(null);
    const router = useRouter();
    const { challenge } = useLocalSearchParams<{ challenge: string }>();
    const [analyzing, setAnalyzing] = useState(false);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="grant permission" />
            </View>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current && !analyzing) {
            setAnalyzing(true);
            try {
                const photo = await cameraRef.current.takePictureAsync({
                    base64: true,
                    quality: 0.5,
                });

                if (photo?.base64) {
                    const result = await analyzeImage(photo.base64, challenge || "something interesting");

                    router.replace({
                        pathname: "/result",
                        params: {
                            result: JSON.stringify(result),
                            imageUri: photo.uri,
                            challenge: challenge
                        }
                    });
                }
            } catch (e) {
                console.error(e);
                alert("Error analyzing image. Please try again.");
                setAnalyzing(false);
            }
        }
    };

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} facing="back" ref={cameraRef}>
                <View style={styles.overlay}>
                    <Text style={styles.challengeText}>Find: {challenge}</Text>
                </View>
                <View style={styles.buttonContainer}>
                    {analyzing ? (
                        <ActivityIndicator size="large" color="#fff" />
                    ) : (
                        <TouchableOpacity style={styles.button} onPress={takePicture}>
                            <View style={styles.innerButton} />
                        </TouchableOpacity>
                    )}
                </View>
            </CameraView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    overlay: {
        position: 'absolute',
        top: 50,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 15,
        borderRadius: 10,
    },
    challengeText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        marginBottom: 40,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    button: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white',
    },
});
