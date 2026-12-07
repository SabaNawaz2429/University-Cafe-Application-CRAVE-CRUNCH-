import {View,Text,SryleSheet,TouchableOpacity} form 'react-native';
export default function StudentCard({Name,rollNum,program,onPress}){
    return(
        <View>
            <TouchableOpacity
                onPress={onPress}>
                    <View style={styles.card}>
                        <Text style={styles.name}>{Name}</Text>
                        <Text>Roll Number:{rollNum}</Text>
                        <Text>Program:{program}</Text>
                    </View>
                </TouchableOpacity>
        </View>
    )
}
const styles=StyleSheet.create({
    card:{
        

    }
})