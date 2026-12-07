import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
export default function HomeScreen(){
    const [menuItems, setMenuItems]=useState([
        { id: '1', name: 'Burger', price: 120 },
        { id: '2', name: 'Pizza', price: 250 },
        { id: '3', name: 'Sandwich', price: 100 },
        { id: '4', name: 'French Fries', price: 80 },
        { id: '5', name: 'Zinger Burger', price: 180 }
    ]);
    const Empty=()=>{setMenuItems([])};
    return(
        <View style={styles.container}>
            <Text style={styles.heading}>CAMPUS BITES CAFE</Text>
            <Text style={styles.count}>{menuItems.length} Items on the menu</Text>
            <FlatList
                data={menuItems}
                keyExtractor={(item)=>item.id}
                renderItem={({item})=>(
                    <View style={styles.card}>
                        <Text style={styles.text}>{item.name}</Text>
                        <Text style={styles.text}>Rs.{item.price}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>No items found</Text>
                }
            /> 
            <Button
                title="Empty Menu"
                onPress={Empty}
            />
        </View>
    
    )
}
const styles= StyleSheet.create({
    container:{
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F5F5'
    },
    heading:{
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 40,
        marginBottom: 20    
    },
    text:{
        fontWeight:'bold',
        fontSize:20,
        color:'white' 
    },
    count:{
        fontSize: 20,
         marginBottom: 10,
         fontWeight:'bold'
    },
    card: {
    padding: 15,
    marginVertical: 7,
    backgroundColor: '#1e1c5e',
    borderWidth: 1,
    borderColor: 'black'  
  },
  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
    fontWeight:'bold',
    color:'black'
  }
})