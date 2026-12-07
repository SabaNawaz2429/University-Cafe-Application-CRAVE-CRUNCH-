import MenuCard from '@/Components1/MenuCard';
import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
export default function HomeScreen(){
    const [menuItems, setMenuItems]=useState([
        { id:'1',name:'Burger',price:200 },
        { id:'2',name:'Pizza',price:250 },
        { id:'3',name:'Sandwich',price:100 },
        { id:'4',name:'French Fries',price:150 },
        { id:'5',name:'Zinger Burger',price:350 }
    ]);
    const[orderCount,setorderCount]=useState(0);
    const[totalPrice,settotalPrice]=useState(0);
    const handleEmptyMenu=()=>{setMenuItems([])};
    const handleOrder=(price:number)=>{
        setorderCount(orderCount+1);
        settotalPrice(totalPrice+price)
    };
    const handleclearOrder=()=>{
        setorderCount(0);
        settotalPrice(0);
    };
    return(
        <View style={styles.container}>
            <Text style={styles.heading}>CRAVE & CRUNCH</Text>
            <Text style={styles.count}>{menuItems.length} Items on the menu</Text>
            <FlatList
                data={menuItems}
                keyExtractor={(item)=>item.id}
                renderItem={({item})=>(
                   <MenuCard
                        name={item.name}
                        price={item.price}
                        onPress={()=> handleOrder(item.price)}
                    />
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>No items found</Text>
                }
            /> 
            <View style={styles.orderBox}>
                <Text style={styles.orderHeading}>YOUR ORDER</Text>
                <Text style={{color:'black',textAlign:'center'}}>Total Items:{orderCount}</Text>
                <Text style={{color:'black',textAlign:'center'}}>Total Price: Rs. {totalPrice}</Text>
                <Button
                    title="Clear Order"
                    onPress={handleclearOrder}
                    color="#2563EB"
                />        
            </View>
            <Button
                title="Empty Menu"
                onPress={handleEmptyMenu}
                color="#2563EB"
            />        
        </View>
    
    );
}
const styles= StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:'#FFF9F0'
    },
    heading:{
        fontSize:30,
        fontWeight:'bold',
        textAlign:'center',
        color:'#14234B',
        marginTop:20,
        marginBottom:20

    },
    orderHeading:{
        fontSize:22,
        fontWeight:'bold',
        marginBottom:10,
        textAlign:'center',
        color:'#14234B'
    },
    count:{
        fontSize: 20,
        marginBottom: 10,
        fontWeight:'bold',
        textAlign:'center',
        color:'#14234B'
    },
    orderBox:{
        padding:5,
        marginTop:10,
        backgroundColor:'skin',
        borderRadius:15,     
    },
  empty: {
    fontSize:18,
    textAlign:'center',
    marginTop:30,
    fontWeight:'bold',
    color:'#14234B'
  }
});