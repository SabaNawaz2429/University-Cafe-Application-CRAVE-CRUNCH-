import { Button, Image, StyleSheet, Text, View } from 'react-native';
export default function ProductCard({image,name,price}){
    return(
        <View style={styles.container}>
            <Image source={{uri:image}} style={styles.image}/>
            <Text style={styles.name}>Product name is:{name}</Text>
            <Text style={styles.price}>Price is:{price}</Text>
            <Button 
                title="Add to Cart"
                onPress={()=>alert(name)}
            />
        </View>

    )
}
const styles=StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        padding:20

    },
    image:{
        height:200,
        width:200,
        padding:20

    },
    name:{
        fontSize:30,
        fontWeight:'bold',
        color:'blue'

    },
    price:{
        fontSize:20,
        fontWeight:'bold',
        color:'brown'

    }


}) 