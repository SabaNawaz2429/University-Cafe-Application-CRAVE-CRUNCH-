import { useState } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'
export default function myApp() {
    const[n1,setn1]=useState('')
    const[n2,setn2]=useState('') 
    let sum=Number(n1)+Number(n2)
    let Diff=Number(n1)-Number(n2)
    return (
        <View style={styles.container}>
            <View style={styles.upperbox}>
                <TextInput style= {styles.input} value={n1} onChangeText={setn1} keyboardType='numeric' placeholder="Enter Num1:" placeholderTextColor='grey'/>
                <TextInput style= {styles.input} value={n2} onChangeText={setn2} keyboardType='numeric' placeholder="Enter Num2:" placeholderTextColor='grey'/>
            </View>
            <View style={styles.lowerbox}>
                <View style={styles.lowerbox1}>
                    <Text style={styles.num}>Sum is: {sum}</Text>
                </View>
                <View style={styles.lowerbox2}>
                    <Text style={styles.num}>Difference is: {Diff}</Text>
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
    },
    input:{
        backgroundColor:'white',
        margin:3,
        padding:5,
        borderRadius:5,
        fontSize:15,
        fontWeight:'bold'

    }

})