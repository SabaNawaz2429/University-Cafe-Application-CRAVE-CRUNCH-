import { Text, View } from "react-native";
export default function About() {
    let age=20;
    let n='Saba'; 
    let d='Computer Science'
    let st='Mam Bushra'  
return (
    <View>
        <View style={{ flex:70, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 25, color: "green" }}>
                Welcome to New File!
            </Text>
         </View>
    <View style={{flex:100,justifyContent:'center',alignItems:'center'}}>
    <Text>Name:{n}</Text>
    <Text>Age:{age}</Text>
    <Text>Department:{d}</Text>
    <Text>Incharge:{st}</Text>
    </View>
    </View>    
);
}
