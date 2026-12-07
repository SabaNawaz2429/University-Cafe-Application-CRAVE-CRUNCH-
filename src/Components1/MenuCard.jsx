import {StyleSheet,Text,View,Button} from 'react-native';
export default function MenuCard({name,price,details="No details yet.",onPress}){
    return(
        <View style={styles.card}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.price}>Rs. {price}</Text>
            <Text style={styles.details}>{details}</Text>
            <Button
                title="Add to Order"
                onPress={onPress}
                color="#2563EB"
            />          
        </View>
    );
}
const styles=StyleSheet.create({
    card:{
        backgroundColor: '#182650',
        borderwidth:1,
        borderColor:'#182650',
        padding:15,
        margin:8,
        borderRadius:15        
    },
    name:{
        fontSize:21,
        fontWeight:'bold',    
        color:'#FFFFFF',
        marginBottom:5,    
    },
    price:{
        fontSize:19,
        fontWeight: 'bold',
        color:'#39D978',
        marginBottom: 5,
    },
    details: {
        fontSize: 14,
        color: '#FFF9F0',
        marginBottom: 10,
    }
});