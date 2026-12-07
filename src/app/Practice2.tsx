// import { useState } from 'react'
// import { StyleSheet, Text, TextInput, View } from 'react-native'
// export default function myApp(){
//     const[string,setstring]=useState('')
//     return(
//         <View style={styles.container}>
//             <TextInput style={styles.Input} value={string} onChangeText={setstring} placeholder="Enter String:" placeholderTextColor='grey' /> 
//             <Text style={styles.text}>You Entered:</Text>
//             <View style={styles.show}>
//                 <Text style={styles.text2}>{string}</Text>
//             </View>
//         </View>

//     )
// }
// const styles=StyleSheet.create({
//     container:{
//         flex:1,
//         backgroundColor:'#18273d',
//     },
//     Input:{
//         backgroundColor:'white',
//         position:'absolute',
//         top:90,
//         left:20,
//         right:20,
//         margin:50,
//         padding:10,
//         // borderBlockColor:'#161515'
//     },
//     text:{
//         color:'white',
//         fontSize:25,
//         justifyContent:'center',
//         alignItems:'center',
//         marginLeft:370,
//         padding:190
//     },
//     show:{
//         backgroundColor:'white',
//         position:'absolute',
//         top:200,
//         left:20,
//         right:20,
//         margin:50,
//         padding:18,
//     },
//     text2:{
//         justifyContent:'center',
//         alignItems:'center'
//     }
    
// })

import { Image, Text, View } from 'react-native'
export default function myApp(){

    return(
        <View>
            <Text style={{margin:20,fontWeight:'bold',textAlign:"center",fontSize:30}}>Image:</Text>
            <Image 
            source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNAl26AVfJvneH0KzbGUGgq1FEl5n_wV6osGC54dz9OA&s=10'}}
            style={{width:200,height:200,borderRadius:100,alignContent:"center"}}
            />
        </View>

    )
}