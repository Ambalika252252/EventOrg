import { StyleSheet, Text, View } from "react-native";

export default function Header(props: { screenname: string }) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{props.screenname}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: '35%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#6b58ffff',
        borderColor: '#6b58ffff',
        borderWidth: 1,
        borderBottomEndRadius: 20,
        borderBottomLeftRadius: 20,
    },
    text: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 500,
        color: '#fff',
    }
});
