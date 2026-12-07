/*
import { Text, View } from 'react-native';
export default function myApp(){
    let age=20;
    let n='Saba'; 
    let d='Computer Science'
    let st='Mam Bushra'
    return(
        <View style={{flex:100,justifyContent:'center',alignItems:'center'}}>
        <Text><b>Name:{n}</b></Text>
        <Text><b>Age:{age}</b></Text>
        <Text><b>Department:{d}</b></Text>
        <Text><b>Incharge:{st}</b></Text>
        </View>
    );
}
*/

// 1st App:
// import { useState } from "react";
// import { Text, TextInput, View } from "react-native";
// export default function MyApp(){
// //   let num1=5;
// //   let num2=10;
//   const [num1,setNum1]=useState("");
//   const [num2,setNum2]=useState("");
//   let sum=Number(num1)+Number(num2);
//   let difference=Number(num2)-Number(num1);
  
//   return(
//     <View style={{flex:1,backgroundColor:"white",padding:100}}>
//       <View style={{flex:2,backgroundColor:"grey",justifyContent:"center",alignItems:"center"}}>
//         {/* <Text style={{fontSize:22}}>Num1:{num1}</Text>
//         <Text style={{fontSize:22}}>Num2:{num2}</Text> */}
//         <View style={{flexDirection: "row",alignItems: "center",margin: 10}}>
//         <Text style={{ fontSize: 20, marginRight: 10 }}>Num 1:</Text>
//         <TextInput
//         style={{height:40,width:90,backgroundColor:'white',padding:5}}
//             // placeholder="Enter Num1:"    
//             onChangeText={setNum1}
//             value={num1}
//             keyboardType="numeric"
//             />
//         </View>    

//         <View
//           style={{flexDirection: "row",alignItems: "center",margin: 10}}>
//           <Text style={{ fontSize: 20, marginRight: 10 }}>Num 2:</Text>
//         <TextInput
//         style={{height:40,width:90,backgroundColor:'white',padding:10}}
//             // placeholder="Enter Num2:"   
//             onChangeText={setNum2}
//             value={num2}
//             keyboardType="numeric"
//             />
//         </View>    

//       </View>
//       <View style={{flex:1,flexDirection:"row"}}>
//         <View style={{flex:1,backgroundColor:"blue",justifyContent:"center",alignItems:"center"}}>
//           <Text style={{fontSize:22, color: 'white'}}>Sum</Text>
//           <Text style={{fontSize:22, color:"white"}}>{sum}</Text>
//         </View>
//         <View style={{flex:1,backgroundColor:"purple",justifyContent:"cener",alignItems:"center",}}>
//           <Text style={{fontSize:22, color:"white"}}>Difference</Text>
//           <Text style={{fontSize:22, color:"white"}}>{difference}</Text>
//         </View>
//       </View>
//     </View>
//   );
// }
// 2nd App:

// import { useState } from "react";
// import { Button, Text, TextInput, View } from 'react-native';
// export default function MyApp(){
// //   let num1=5;
// //   let num2=10;
//   const [num1,setNum1]=useState("");
//   const [num2,setNum2]=useState("");
//   const [res,setresult]=useState("");
//   const addition=()=> {
//     setresult((num1)+(num2));
//   }; 
//   const subtraction = () => {
//     setresult((num1) - (num2));
//   }; 

// return(
//     <View style={{flex:1,backgroundColor:"white",padding:10}}>
//      <View style={{flex:2,backgroundColor:"grey",justifyContent:"center",alignItems:"center"}}>
//        <View style={{flexDirection: "row",alignItems: "center",margin: 10}}>
//        <Text style={{ fontSize: 20, marginRight: 10 }}>Num 1:</Text>
//        <TextInput
//         style={{height:40,width:90,backgroundColor:'white',padding:5}}
//             // placeholder="Enter Num1:"    
//             onChangeText={setNum1}
//             value={num1}
//             keyboardType="numeric"
//             />
//         </View>    

//         <View
//           style={{flexDirection: "row",alignItems: "center",margin: 10}}>
//           <Text style={{ fontSize: 20, marginRight: 10 }}>Num 2:</Text>
//         <TextInput
//         style={{height:40,width:90,backgroundColor:'white',padding:10}}
//             // placeholder="Enter Num2:"   
//             onChangeText={setNum2} 
//             value={num2}
//             keyboardType="numeric"
//         />
//         </View> 
//         <View style={{flexDirection: "row",alignItems: "center",gap: 15,margin: 10,}}>  
//         <Button 
//           title='Sum'
//           onPress={addition}
//         />
//         <Button
//            title="Sub"
//            onPress={subtraction} 
//         />
//         </View> 
//         <View style={{height:80,width:160,backgroundColor:"purple",justifyContent:"center",alignItems:"center",margin:10,borderRadius:5
//         }}>
//           <Text style={{ fontSize: 22, color: "white" }}>Result</Text>
//           <Text style={{ fontSize: 22, color: "white" }}>{res}</Text>
//         </View>
//       </View>
//     </View>       
//   );
// }


// 3rd app:
// import { Link } from 'expo-router';
// import { View } from 'react-native';
// export default function MyApp(){
//   return(
//     <View style ={{flex:1,justifyContent:"center",alignItems:"center"}}>
//       <Link href="/link" style={{color: 'blue',marginTop:20,fontSize:30}}>
//         Go to New file 
//       </Link>   
//     </View>

//   );
// }

// Show name with index
// import { FlatList, Text, View } from 'react-native';

// export default function MyApp() {

//   const students = [
//     { id: '1', name: 'Ali' },
//     { id: '2', name: 'Sara' },
//     { id: '3', name: 'Ahmed' },
//     { id: '4', name: 'Ayesha' },
//   ];

//   return (
//     <View style={{ flex: 1, padding: 20 }}>
//       <Text style={{ fontSize: 24 }}>
//         Student List
//       </Text>

//       <FlatList
//         data={students}
//         renderItem={({item, index}) => (
//           <Text style={{ fontSize: 20, padding: 10 }}>
//             {index}-{item.name}
//           </Text>
//         )}
//         keyExtractor={(item) => item.id}
//       />
//     </View>
//   );
// }

// 4rth App:Add Image
// import { FlatList, Image, Text, View } from 'react-native';

// export default function MyApp() {

//   const students = [
//     { id: '1', name: 'Ali' ,image:'https://i.pravatar.cc/150?img=11'},
//     { id: '2', name: 'Sara',image :'https://i.pravatar.cc/150?img=47' },
//     { id: '3', name: 'Ahmed',image :'https://i.pravatar.cc/150?img=12' },
//     { id: '4', name: 'Ayesha',image:'https://i.pravatar.cc/150?img=44' },
//     { id: '5', name: 'Munaza',image:'https://i.pravatar.cc/150?img=49'}
//   ];

//   return (
//     <View style={{ flex: 1, padding: 20, backgroundColor:'white' }}>
//       <Text style={{ fontSize: 24,fontWeight:'bold',marginBottom:20,textAlign:'center'}}>
//         Student Attendence App
//       </Text>

//       <FlatList
//         data={students}
//         renderItem={({item, index}) => (
//           <View style={{flexDirection: 'row',alignItems: 'center',padding: 12,marginBottom: 10,backgroundColor: 'white',borderRadius: 10,}}>
//           <Text style={{ fontSize: 16, marginRight: 10 }}>
//             {index+1}
//           </Text>
//           <Image
//               source={{ uri: item.image }}
//               style={{
//                 width: 60,
//                 height: 60,
//                 borderRadius: 30,
//                 marginRight: 15,
//               }}
//             />
//           <Text style={{ fontSize: 20, fontWeight: '500' }}>
//               {item.name}
//             </Text>  
//           </View>  
//         )}
//         keyExtractor={(item) => item.id}
//       />
//     </View>
//   );
// }

// import { Text, View } from 'react-native';
// export default function Home() {
//     return (
//         <View style={{
//             flex: 1,
//             justifyContent: 'center',
//             alignItems: 'center'
//         }}>
//             <Text style={{fontSize: 25, fontWeight: 'bold'}}>
//                 Welcome to Student App
//             </Text>
//         </View>
//     );
// }
import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {

  const [menuItems, setMenuItems] = useState([
    { id: '1', name: 'Burger', price: 120 },
    { id: '2', name: 'Pizza', price: 250 },
    { id: '3', name: 'Sandwich', price: 100 },
    { id: '4', name: 'French Fries', price: 80 },
    { id: '5', name: 'Zinger Burger', price: 180 }
  ]);

  const handleEmpty = () => {
    setMenuItems([]);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>Campus Bites Cafe</Text>

      <Text>{menuItems.length} items on the menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No items found</Text>
        }
      />

      <Button
        title="Empty Menu"
        onPress={handleEmpty}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5'
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20
  },
  card: {
    padding: 15,
    marginVertical: 7,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'gray'
  },
  empty: {
    fontSize: 25,
    textAlign: 'center',
    marginTop: 30
  }
});
