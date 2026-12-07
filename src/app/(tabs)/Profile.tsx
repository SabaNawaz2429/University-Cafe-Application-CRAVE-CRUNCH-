import { Text, View } from 'react-native';
export default function Profile(){
    let age=20;
    let n='Saba'; 
    let d='Computer Science'
    let st='Mam Bushra'
    return(
        <View style={{flex:100,justifyContent:'center',alignItems:'center'}}>
        <Text style={{fontWeight: 'bold'}}>Name: {n}</Text>
        <Text style={{fontWeight: 'bold'}}>Age: {age}</Text>
        <Text style={{fontWeight: 'bold'}}>Department: {d}</Text>
        <Text style={{fontWeight: 'bold'}}>Incharge: {st}</Text>
        </View>
    );
}
