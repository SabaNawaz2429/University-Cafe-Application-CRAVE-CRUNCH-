// // import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
// // export default function myApp(){
// //     const students=[
// //         // {id: 1,name:"Ali",Image:require('./assets/student/pic1.jpg')},
// //         // {id: 2,name:"Sara",Image:require('./assets/student/pic2.jpg')},
// //         {id: 3,name:"Ahmar",Image:'https://i.pravatar.cc/150?img=12'},
// //         {id: 4,name:"Munaza",Image:'https://i.pravatar.cc/150?img=49'},
// //         {id: 5,name:"Aneeza",Image:'https://i.pravatar.cc/150?img=44'}
// //     ];
// //     return(
// //         <View style={styles.container}>
// //             <FlatList
// //                 data={students}
// //                 renderItem={({index,item})=>(
// //                     <View>
// //                         <Image source={{uri:item.Image}} style={styles.Image}/>

// //                     <Text style={styles.text}>{index+1}--{item.name}</Text>
// //                     </View>
// //                 )}
// //                 keyExtractor={(item)=>String(item.id)}
// //             />
// //         </View>
// //     )
// // }
// // const styles= StyleSheet.create({
// //     container:{
// //         flex:1,
// //         backgroundColor:"white",
// //         margin:20,
// //         padding:50

// //     },
// //     text:{
// //         color:"blue",
// //         fontSize:20,
// //     },
// //     Image:{
// //         height:50,
// //         width:45,
// //         borderRadius:20,
// //         marginRight:15
    
// //     }
// // })

// // import { FlatList,Text,View } from  "react-native";
// // export default function myApp(){
// //     const student=[
// //         {id:1,Name:"Saba",cgp:3.5,Section:"Morning-B"},
// //         {id:2,Name:"Sadaf",cgp:3.9,Section:"Morning-B"},
// //         {id:3,Name:"Momina",cgp:3.3,Section:"Morning-B"},
// //         {id:4,Name:"Ayesha",cgp:3.1,Section:"Morning-B"}
// //     ]
// //     return(
// //         <View>
// //             <FlatList
// //                 data={student}
// //                 renderItem={({item})=>
// //                     <Text>{item.Name}:{item.id}</Text>
// //                 }
// //                 keyExtractor={(item)=>item.id}
// //             />
// //         </View>
// //     )
// // }    
// // const styles=StyleSheet.create({
// //     container:{
// //         flex:1,
// //         backgroundColor:"pink"
// //     }
// // })    
// import {useState} from 'react';
// import{View,Text,FlatList,StyleSheet} from 'react-native';
// import StudentCard from '@/Components1/StudentCard';
// export default function Flatlist(){
//     const[Student,setStudent]=useState(" ")
//     const Student=[
//         {id:1,Name:"Saba",rollNum:100,program:"Computer Science"},
//         {id:2,Name:"Sara",rollNum:101,program:"IT"},
//         {id:3,Name:"Ali",rollNum:102},
//         {id:4,Name:"Shahmeer",rollNum:103,program:"Software Engeenring"}
//     ]
//     return(
//         <View style={styles.container}>
//             <Text style={styles.heading}>STUDENT LIST</Text>
//             <FlatList
//                 data={Student}
//                 keyExtractor={(item)=>item.id}
//                 renderItem={({item})=>
//                     <StudentCard
//                         Name={item.Name}
//                         rollNum={item.rollNum}
//                         program={item.program}
//                         onPress={()=>
//                             setStudent(item.Name)
//                         }
//                     />    
//                 }
                   
//             />  
//             <Text style={styles.selected}>SELECTED STUDENT:{Student}</Text>     
//         </View>
//     )
// }
// const styles=StyleSheet.create({
//     container:{
//         flex:1,
//         padding:15,
//         backgroundColor:"white"
//     },
//     heading:{
//         fontSize:25,
//         fontWeight:"bold",
//         textAlign:'center',
//         marginBottom:15
//     },
//     selected:{
//         fontSize:18,
//         fontWeight:"bold",
//         color:"green",
//         margin:10
//     }
// })
