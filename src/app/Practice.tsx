import { StyleSheet, Text, View } from 'react-native'
export default function myApp() {
    let Num1 = 10
    let Num2 = 5
    let Sum = Num1 + Num2
    let Difference = Num1 - Num2
    return (
        <View style={styles.container}>
            <View style={styles.upperbox}>
                <Text style={styles.num}>Num1 is: {Num1}</Text>
                <Text style={styles.num}>Num2 is: {Num2}</Text>
            </View>
            <View style={styles.lowerbox}>
                <View style={styles.lowerbox1}>
                    <Text style={styles.num}>Sum is: {Sum}</Text>
                </View>
                <View style={styles.lowerbox2}>
                    <Text style={styles.num}>Difference is: {Difference}</Text>
                </View>

            </View>
        </View>

    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor:'#b7bede',
        marginTop:20,
        margin:50 
    },
    upperbox: {
        flex: 1,
        backgroundColor: "#bb3333",
        alignItems: 'center',
        justifyContent: 'center'
    },
    lowerbox: {
        flexDirection: 'row',
        flex: 1,
        // backgroundColor:'#3b57e6'
    },
    lowerbox1: {
        // flexDirection:'row',
        flex: 1,
        backgroundColor: "#3a3030",
        alignItems: 'center',
        justifyContent: 'center'
    },
    lowerbox2: {
        // flexDirection:'row',
        flex: 1,
        backgroundColor: "#9948c8",
        alignItems: 'center',
        justifyContent: 'center'
    },
    num: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center',
        justifyContent: 'center',
        color:'white'
    }



})